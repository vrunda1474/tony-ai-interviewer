
const $ = id => document.getElementById(id),
    info = $('info'),
    synth = window.speechSynthesis
let session, index, historyRows = [],
    mode, busy = false,
    currentSpeech
const welcome = "Hey, it's Tony! Your practice interviewer. What is your name?"

function englishVoice() {
    const voices = synth.getVoices().filter(v => /^en/i.test(v.lang)).sort((a, b) => Number(b.localService) - Number(a.localService))
    const male = v => /\b(david|mark|george|james|alex|daniel|ravi|rishi|guy|ryan|andrew|male|fred|aaron|matthew|christopher|brian|eric|tom|arthur)\b/i.test(v.name)
    return voices.find(v => /Microsoft David/i.test(v.name)) || voices.find(v => v.localService && male(v)) || voices.find(male) || voices.find(v => v.localService) || voices[0]
}

function speak(t, onStart) {
    if (!synth) return
    if (currentSpeech) synth.cancel()
    const u = new SpeechSynthesisUtterance(t),
        v = englishVoice()
    currentSpeech = u
    if (v) u.voice = v
    if (onStart) u.onstart = onStart
    u.lang = v?.lang || 'en-US';
    u.pitch = .88;
    u.rate = .96;
    synth.speak(u)
}
// Some browsers require a user gesture for speech, even if the voices are ready.
let introduced = false

function introSpeech() {
    if (!synth || introduced || $('intro').hidden) return
    speak(welcome, () => {
        introduced = true
    })
}

function unlockIntro(e) {
    if (!e.isTrusted || e.repeat || (e.type === 'pointerdown' && e.pointerType !== 'mouse')) return
    for (const k of ['pointerdown', 'click', 'keydown']) document.removeEventListener(k, unlockIntro, true)
    if (!introduced && !synth.speaking) introSpeech()
}
if (synth) {
    for (const k of ['pointerdown', 'click', 'keydown']) document.addEventListener(k, unlockIntro, true)
    // Start before drawing the orb, without waiting for window.load.
    introSpeech()
}

function show(id) {
    synth?.cancel();
    document.querySelectorAll('section').forEach(s => s.hidden = s.id !== id);
    $('msg').textContent = '';
    window.scrollTo(0, 0)
    if (id !== 'intro') introduced = true
    if (id === 'choice') speak('Would you like an HR interview or a technical interview?')
    if (id === 'intro') draw()
}
$('hello').onsubmit = e => {
    e.preventDefault();
    let n = $('who').value.trim();
    if (!n) return
    info.elements.namedItem('name').value = n
    const h = new Date().getHours()
    $('greet').textContent = 'Good ' + (h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening') + ', ' + n + '!'
    show('profile');
    speak($('greet').textContent + ' Let’s begin the interview. First, please fill out this form.')
}
info.onsubmit = e => {
    e.preventDefault()
    if (!info.file.files.length && info.resume.value.trim().length < 20) {
        $('msg').textContent = 'Upload a résumé or paste at least 20 characters.';
        return
    }
    show('choice')
}


const choose = values => values[Math.floor(Math.random() * values.length)]
const escapeRE = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const scanSkills = t => skillList.filter(x => new RegExp('(?:^|\\W)' + escapeRE(x) + '(?!\\w)', 'i').test(t))

function projectTitle(t) {
    const lines = t.split(/\n/).map(l => l.trim()).filter(Boolean)
    for (let i = 0; i < lines.length; i++) {
        let prefix = /^(?:(?:academic|key|personal|selected|major) )?projects?\b(?: title)?[ :#\d.\-]*/i
        let line = lines[i]
        if (prefix.test(line)) line = line.replace(prefix, '') || lines[i + 1] || ''
        else if (!/dashboard|prediction|recommender|classifier|chatbot|management system|forecasting/i.test(line)) continue
        line = line.split(/[|•│]|\s+[–—-]\s+/)[0].trim()
        if (line.length <= 75 && line.includes(' ') && !/@|https?:|[;?!]|^(skills|experience|education|built|developed|created|implemented|designed|worked|using|analyzed)\b/i.test(line)) return 'your project “' + line + '”'
    }
    return 'a project from your résumé or coursework'
}
async function readResume(file) {
    if (file.size > 5000000) throw Error('Choose a file under 5 MB.')
    try {
        if (/\.txt$/i.test(file.name)) return await file.text()
        const bytes = new Uint8Array(await file.arrayBuffer())
        if (/\.docx$/i.test(file.name)) {
            const doc = fflate.unzipSync(bytes, {
                filter: f => f.name === 'word/document.xml' && f.originalSize < 15000000
            })
            if (!doc['word/document.xml']) throw Error()
            const xml = new DOMParser().parseFromString(fflate.strFromU8(doc['word/document.xml']), 'application/xml')
            return Array.from(xml.getElementsByTagNameNS('*', 'p'), p => p.textContent).join('\n')
        }
        if (/\.pdf$/i.test(file.name)) {
            const pdf = await import('./pdf.mjs')
            pdf.GlobalWorkerOptions.workerSrc = './pdf.worker.mjs'
            const doc = await pdf.getDocument({
                data: bytes,
                isEvalSupported: false,
                useSystemFonts: false,
                disableFontFace: true
            }).promise
            let out = ''
            try {
                for (let i = 1; i <= Math.min(doc.numPages, 10); i++) {
                    const page = await doc.getPage(i)
                    for (const x of (await page.getTextContent()).items) out += (x.str || '') + (x.hasEOL ? '\n' : ' ')
                    out += '\n'
                }
            } finally {
                await doc.destroy()
            }
            return out
        }
    } catch {}
    throw Error('Unable to read this file. Paste the résumé text instead.')
}


function reviewLocal(row, a) {
    if (!a.trim()) return {
        score: 0,
        good: 'Skipped',
        next: row.tip,
        method: 'Skipped'
    }
    let hits = [],
        miss = []
    for (const test of row.criteria.split(';')) {
        const [label, cues] = test.split('~')
        const hit = cues.split('|').some(p => new RegExp((/^\w/.test(p) ? '\\b' : '') + escapeRE(p), 'i').test(a));
        (hit ? hits : miss).push(label)
    }
    return {
        score: 3 * hits.length + Number(hits.length > 0 && new Set(a.trim().toLowerCase().split(/\s+/)).size >= 12),
        good: hits.length ? 'Detected cues for ' + hits.join(', ') : 'No checklist cues detected.',
        next: (miss.length ? 'Review ' + miss.join(', ') + '. ' : '') + row.tip,
        method: 'Checklist'
    }
}


async function post(path, body) {
    if (path === '/rate') return reviewLocal(session.items[Number(body.get('index'))], body.get('answer'))
    const {
        role,
        company,
        mode,
        jd,
        file,
        resume
    } = Object.fromEntries(body)
    const cv = (file ? await readResume(file) : resume).trim().slice(0, 18000)
    if (cv.length < 20) throw Error('Paste at least 20 characters of résumé text or upload a readable document.')
    if (jd.trim().length < 10 || !role.trim() || !company.trim()) throw Error('Please complete the job details.')
    const rs = scanSkills(cv),
        js = scanSkills(jd)
    const skill = choose(rs.filter(x => js.includes(x))) || choose(rs) || 'a skill of your choice'
    const focus = choose(js.filter(x => x !== skill)) || choose(js) || 'the main responsibility in the job description'
    const values = {
        role,
        company,
        skill,
        focus,
        project: projectTitle(cv)
    }
    const track = mode === 'HR' ? 'HR' : /machine learning|data scientist|ai engineer|ml engineer/i.test(role) ? 'Data Scientist' : /analyst|data|business intelligence|analytics|power bi|\bbi\b/i.test(role) ? 'Data Analyst' : 'Developer'
    let previous = []
    try {
        previous = JSON.parse(body.get('previous'))
    } catch {}
    const rotation = []
    const items = Array.from({
        length: 8
    }, (_, i) => {
        const old = previous?.[i],
            all = [0, 1, 2, 3, 4]
        let group = Array.isArray(old) && old.length <= 5 && old.every(v => all.includes(v)) && new Set(old).size === old.length ? old : []
        const next = choose(all.filter(x => group.length === 5 ? x !== group[4] : !group.includes(x)))
        rotation.push(group.length === 5 ? [next] : [...group, next])
        let row = {
            ...choose(bank[track][next][i])
        }
        row.q = row.q.replace(/@(role|company|skill|focus|project)/g, (_, k) => values[k])
        if (mode === 'Technical' && next === 0 && i === 1 && tasks[skill]) row.q = 'Your résumé lists ' + skill + '. Imagine you need to build ' + tasks[skill] + '. Which steps would you take, and how would you verify the result?'
        if (mode === 'Technical' && next === 0 && i === 2 && tasks[focus] && focus !== skill) row.q = 'The job description mentions ' + focus + '. Suppose ' + company + ' needs ' + tasks[focus] + '. How would you use ' + focus + ' for this task, and how would you check your output?'
        return row
    })
    return {
        rotation,
        items,
        ai: false,
        token: 'browser'
    }
}


function loading(on, msg = '') {
    busy = on;
    document.querySelectorAll('main button').forEach(b => b.disabled = on);
    $('msg').textContent = msg
}
const rotationMemory = {}

function rotationKey(m) {
    return 'tony.rotation.v1.' + m
}
async function start(m) {
    if (busy) return
    mode = m;
    let data = new FormData(info);
    if (!info.file.files.length) data.delete('file');
    data.set('mode', mode);
    const key = rotationKey(mode)
    let saved = rotationMemory[key]
    try {
        saved = saved || localStorage.getItem(key)
    } catch {}
    data.set('previous', saved || '[]')
    loading(true, 'Preparing your questions…')
    try {
        session = await post('/start', data)
        rotationMemory[key] = JSON.stringify(session.rotation)
        try {
            localStorage.setItem(key, rotationMemory[key])
        } catch {}
        index = 0;
        historyRows = [];
        show('room');
        ask();
        loading(false)
    } catch (e) {
        show('profile');
        loading(false, e.message)
    }
}

function ask() {
    let item = session.items[index]
    $('count').textContent = mode + ' · Question ' + (index + 1) + ' of 8';
    $('bar').value = index + 1
    $('topic').textContent = item.topic;
    $('question').textContent = item.q
    $('answer').value = '';
    $('answer').readOnly = false
    $('msg').textContent = ''
    $('next').textContent = index === session.items.length - 1 ? 'Finish interview' : 'Next question'
    $('method').textContent = 'Your scores and feedback will appear after the interview.'
    speak(item.q);
    window.scrollTo(0, 0)
}
$('again').onclick = () => speak(session.items[index].q)


function line(parent, tag, t) {
    let el = document.createElement(tag);
    el.textContent = t;
    parent.append(el)
}

function explain(box, r) {
    line(box, 'b', r.score + '/10 · ' + r.method);
    line(box, 'p', r.good);
    line(box, 'div', r.next)
}
async function submit(skip) {
    if (busy) return
    let answer = skip ? '' : $('answer').value.trim()
    if (!answer && !skip) {
        $('msg').textContent = 'Type an answer or select Skip.';
        return
    }
    synth?.cancel()
    historyRows[index] = {
        ...session.items[index],
        answer
    }
    if (index < session.items.length - 1) {
        index++
        ask()
        return
    }
    $('answer').readOnly = true
    try {
        for (const [i, row] of historyRows.entries()) {
            if (row.score !== undefined) continue
            loading(true, 'Reviewing your interview… ' + (i + 1) + ' of ' + historyRows.length)
            Object.assign(row, await post('/rate', new URLSearchParams({
                token: session.token,
                index: i,
                answer: row.answer
            })))
        }
    } catch (e) {
        $('answer').readOnly = false
        loading(false, e.message + ' Your answers are still on this page.')
        return
    }
    loading(false)
    report()
}
$('skip').onclick = () => submit(true);
$('next').onclick = () => submit(false)

function report() {
    show('report');
    $('results').replaceChildren()
    $('summary').textContent = mode + ' · ' + info.role.value + ' at ' + info.company.value
    const avg = (historyRows.reduce((a, r) => a + r.score, 0) / historyRows.length).toFixed(1)
    $('total').textContent = avg + ' / 10'
    $('weak').textContent = 'Practice next — ' + [...historyRows].sort((a, b) => a.score - b.score).slice(0, 2).map(r => r.topic).join(' and ')
    for (const r of historyRows) {
        let box = document.createElement('article');
        line(box, 'h3', r.q);
        line(box, 'p', r.answer || 'Skipped');
        explain(box, r);
        $('results').append(box)
    }
    speak('Your interview is complete. Your average practice score is ' + avg + ' out of ten.')
}


// Animated point cloud. The outer diameter stays fixed.
const canvas = document.querySelector('canvas'),
    ctx = canvas.getContext('2d')

function draw() {
    if ($('intro').hidden) return
    let t = performance.now() / 1700
    ctx.clearRect(0, 0, 820, 600);
    ctx.save();
    ctx.translate(410, 300)
    const g = ctx.createRadialGradient(0, 0, 35, 0, 0, 300)
    g.addColorStop(0, '#4847d255');
    g.addColorStop(.61, '#6936ea77');
    g.addColorStop(1, '#7340ff00')
    ctx.fillStyle = g;
    ctx.fillRect(-300, -300, 600, 600);
    ctx.globalCompositeOperation = 'lighter'
    for (let j = 0; j < 62; j++) {
        let a = j / 62 * Math.PI * 2 + t * .3
        ctx.fillStyle = 'hsla(' + (228 + 38 * Math.sin(a)) + ',95%,65%,.58)'
        for (let i = 0; i < 180; i++) {
            let b = i * Math.PI / 180,
                r = 203 + 9 * Math.sin(4 * b + 3 * a + t) + 5 * Math.cos(8 * b - t),
                x = r * Math.sin(b) * Math.cos(a + 1.7 * Math.sin(b * 2 + t * .6)),
                y = r * Math.cos(b)
            ctx.fillRect(x * .88 - y * .47, y * .88 + x * .47, 2.3, 2.3)
        }
    }
    ctx.restore()
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(draw)
}
requestAnimationFrame(draw)
