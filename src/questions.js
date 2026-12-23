const bank = {
  "HR": [
    [
      [
        {
          "topic": "Introduction",
          "q": "Tell me about yourself and what brought you to the @role role.",
          "criteria": "Background~degree|student|studying|completed|graduate|experience|intern|worked|studied|pursuing;Relevant example~project|built|created|develop|analy|managed|led |intern;Motivation~want|interest|enjoy|goal|because|excited|passion|hope",
          "tip": "Connect your background to one accomplishment and explain why this role appeals to you."
        },
        {
          "topic": "Introduction",
          "q": "Which parts of your background make you a good fit for this @role opening?",
          "criteria": "Background~degree|student|studying|completed|graduate|experience|intern|worked|studied|pursuing;Relevant example~project|built|created|develop|analy|managed|led |intern;Motivation~want|interest|enjoy|goal|because|excited|passion|hope",
          "tip": "Connect your background to one accomplishment and explain why this role appeals to you."
        }
      ],
      [
        {
          "topic": "Company",
          "q": "What have you learned about @company, and why do you want to join?",
          "criteria": "Company knowledge~product|service|customer|client|industry|mission|culture|market|business;Personal connection~because|interest|value|align|enjoy|excited;Contribution~bring|contribute|help|apply|support|improve|build",
          "tip": "Name a real company initiative, explain its appeal and connect it to one skill."
        },
        {
          "topic": "Company",
          "q": "What interests you about the work at @company? How would you contribute?",
          "criteria": "Company knowledge~product|service|customer|client|industry|mission|culture|market|business;Personal connection~because|interest|value|align|enjoy|excited;Contribution~bring|contribute|help|apply|support|improve|build",
          "tip": "Name a real company initiative, explain its appeal and connect it to one skill."
        }
      ],
      [
        {
          "topic": "Role fit",
          "q": "This job mentions @focus. How have you prepared for that part of the role?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Describe the situation, your own action and what changed. Use a concrete outcome if available."
        },
        {
          "topic": "Role fit",
          "q": "How would you show a hiring manager that you are ready to work with @focus?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Describe the situation, your own action and what changed. Use a concrete outcome if available."
        }
      ],
      [
        {
          "topic": "Teamwork",
          "q": "Describe a time you received difficult feedback. What did you change?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Describe the situation, your own action and what changed. Use a concrete outcome if available."
        },
        {
          "topic": "Teamwork",
          "q": "When did you last help someone finish a challenging task?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Describe the situation, your own action and what changed. Use a concrete outcome if available."
        },
        {
          "topic": "Teamwork",
          "q": "Tell me about a time you disagreed with a teammate. How did you resolve it?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Describe the situation, your own action and what changed. Use a concrete outcome if available."
        }
      ],
      [
        {
          "topic": "Scenario",
          "q": "Two managers give you urgent tasks due today. What do you do first, and why?",
          "criteria": "Assess impact~impact|priorit|risk|urgent|assess|review|understand|check;Communicate~tell|inform|discuss|speak|talk|communicat|notify|ask|explain|contact;Next action~plan|schedule|correct|fix|update|agree|follow|resolve|adjust|deadline|deliver",
          "tip": "Explain what is at risk, who needs to know and what you would do next."
        },
        {
          "topic": "Scenario",
          "q": "You notice a mistake just before a presentation. How would you handle it?",
          "criteria": "Assess impact~impact|priorit|risk|urgent|assess|review|understand|check;Communicate~tell|inform|discuss|speak|talk|communicat|notify|ask|explain|contact;Next action~plan|schedule|correct|fix|update|agree|follow|resolve|adjust|deadline|deliver",
          "tip": "Explain what is at risk, who needs to know and what you would do next."
        },
        {
          "topic": "Scenario",
          "q": "A teammate misses a deadline that affects your work. How do you respond?",
          "criteria": "Assess impact~impact|priorit|risk|urgent|assess|review|understand|check;Communicate~tell|inform|discuss|speak|talk|communicat|notify|ask|explain|contact;Next action~plan|schedule|correct|fix|update|agree|follow|resolve|adjust|deadline|deliver",
          "tip": "Explain what is at risk, who needs to know and what you would do next."
        }
      ],
      [
        {
          "topic": "Career goals",
          "q": "Where would you like to be professionally in three years?",
          "criteria": "Goal~goal|want|aim|hope|lead|become|see myself;Development~learn|skill|develop|improve|practice|course|master;Application~team|project|company|role|business|client|impact|responsib",
          "tip": "Pick a realistic goal, a skill to build and a responsibility you hope to take on."
        },
        {
          "topic": "Career goals",
          "q": "What would you like to learn in the next five years, and how does this role help?",
          "criteria": "Goal~goal|want|aim|hope|lead|become|see myself;Development~learn|skill|develop|improve|practice|course|master;Application~team|project|company|role|business|client|impact|responsib",
          "tip": "Pick a realistic goal, a skill to build and a responsibility you hope to take on."
        }
      ],
      [
        {
          "topic": "Relocation",
          "q": "If this role required moving to another city, what would you need to consider?",
          "criteria": "Position~yes|no |not |open|willing|prefer|can |could|unable|depends;Consideration~location|city|family|cost|support|reason|because|personal|housing|remote|office;Practical next step~week|month|time|notice|discuss|confirm|plan|start|alternative|flexib|hybrid",
          "tip": "State your preference honestly. Mention timing or an alternative. Declining relocation is fine."
        },
        {
          "topic": "Relocation",
          "q": "Would you be willing to relocate for this position at @company? What would influence your decision?",
          "criteria": "Position~yes|no |not |open|willing|prefer|can |could|unable|depends;Consideration~location|city|family|cost|support|reason|because|personal|housing|remote|office;Practical next step~week|month|time|notice|discuss|confirm|plan|start|alternative|flexib|hybrid",
          "tip": "State your preference honestly. Mention timing or an alternative. Declining relocation is fine."
        }
      ],
      [
        {
          "topic": "Compensation",
          "q": "How would you approach a discussion about your starting salary?",
          "criteria": "Expectation or budget question~lpa|lakh|₹|range|budget|package|expect|salary;Reason~market|research|role|skill|experience|responsibil|industry;Discussion~open|discuss|flexib|benefit|negotiat|overall|consider|share",
          "tip": "Give a researched range or ask about the budget. Explain your reasoning and priorities."
        },
        {
          "topic": "Compensation",
          "q": "What salary range would you consider for this @role position, and why?",
          "criteria": "Expectation or budget question~lpa|lakh|₹|range|budget|package|expect|salary;Reason~market|research|role|skill|experience|responsibil|industry;Discussion~open|discuss|flexib|benefit|negotiat|overall|consider|share",
          "tip": "Give a researched range or ask about the budget. Explain your reasoning and priorities."
        }
      ]
    ],
    [
      [
        {
          "topic": "Strengths",
          "q": "Which strength would your last teammate say you brought to a project? Describe a moment when it made a difference.",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Give an example others could verify and explain what changed."
        }
      ],
      [
        {
          "topic": "Customer focus",
          "q": "Imagine a customer at @company is unhappy with a delayed response. What would you say, and how would you follow up?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Acknowledge the delay, clarify the need and agree on a realistic update."
        }
      ],
      [
        {
          "topic": "Skill gap",
          "q": "Which requirement in this job description would take the most work for you to meet? How would you close the gap?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Name one gap and a practice task with a measurable target."
        }
      ],
      [
        {
          "topic": "Leadership",
          "q": "You are leading a group assignment and nobody has volunteered for the hardest part. How would you divide the work fairly?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Discuss skills, capacity, shared responsibility and a check-in."
        }
      ],
      [
        {
          "topic": "Ethics",
          "q": "A colleague asks you to leave an unfavourable result out of a report. What would you do and why?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Check the facts, explain why the result matters and seek guidance if needed."
        }
      ],
      [
        {
          "topic": "Failure",
          "q": "Tell me about a goal you missed. What did you learn, and how did you change your next attempt?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Own your part and show a specific change in behaviour."
        }
      ],
      [
        {
          "topic": "Availability",
          "q": "If offered this position, when could you realistically start? Which commitments would affect that date?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Give a realistic timeline and explain any remaining commitments."
        }
      ],
      [
        {
          "topic": "Decision making",
          "q": "If you received two offers with similar pay, what factors would you compare before deciding?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Rank two meaningful factors and explain the trade-off."
        }
      ]
    ],
    [
      [
        {
          "topic": "Initiative",
          "q": "What is something you started without being asked? What prompted you to act, and what happened?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Show how you spotted a need, took ownership and followed up."
        }
      ],
      [
        {
          "topic": "Research",
          "q": "Before joining @company, what would you want to learn about its customers, and how would you find out?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Name a question, a credible source and a decision the answer would inform."
        }
      ],
      [
        {
          "topic": "Explaining work",
          "q": "How would you explain a recent project to a manager with no technical background? Give the explanation you would actually use.",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Start with the problem and finish with its impact in everyday language."
        }
      ],
      [
        {
          "topic": "Listening",
          "q": "Describe a time someone changed your mind. What evidence persuaded you and what did you do differently?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Explain your original view, the new evidence and the result."
        }
      ],
      [
        {
          "topic": "Ambiguity",
          "q": "Your manager asks you to improve a process without defining what better means. What would you ask before starting?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Clarify the goal, current baseline and success measure."
        }
      ],
      [
        {
          "topic": "Self-awareness",
          "q": "What work habit are you currently trying to improve? How do you know whether you are making progress?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Describe a routine and a way to track improvement."
        }
      ],
      [
        {
          "topic": "Remote work",
          "q": "If your team worked in different cities, how would you keep everyone updated without scheduling too many meetings?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Give a communication routine and an example of when a call is useful."
        }
      ],
      [
        {
          "topic": "Expectations",
          "q": "What support would you want from your manager in the first few weeks, and what would you handle independently?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Separate areas where you need context from tasks you can own."
        }
      ]
    ],
    [
      [
        {
          "topic": "Achievement",
          "q": "Which accomplishment outside your exams are you proudest of? What made it challenging?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Explain the obstacle, your personal effort and the result."
        }
      ],
      [
        {
          "topic": "Values",
          "q": "Describe a time you had to choose between finishing quickly and doing careful work. How did you decide?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Explain the stakes and how you managed the trade-off."
        }
      ],
      [
        {
          "topic": "Learning speed",
          "q": "Describe a time you had to learn a tool quickly. How did you decide what to learn first and check your progress?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Link the learning plan to a deadline and a working example."
        }
      ],
      [
        {
          "topic": "Inclusion",
          "q": "A quiet teammate sends you a useful suggestion after every meeting. How would you help the team hear their ideas earlier?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Ask their preference and offer a way to contribute before the meeting."
        }
      ],
      [
        {
          "topic": "Adaptability",
          "q": "Halfway through a project the customer changes the main requirement. How would you adapt your plan?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Assess the impact, agree on priorities and communicate the revised timeline."
        }
      ],
      [
        {
          "topic": "Motivation",
          "q": "How do you stay accurate when a task becomes repetitive? Give an example from a project or internship.",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Explain your routine and an error check you used."
        }
      ],
      [
        {
          "topic": "Work environment",
          "q": "What type of work environment helps you do your best work? Describe a time you adapted to a different environment.",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Explain your preference and show flexibility with an example."
        }
      ],
      [
        {
          "topic": "Closing questions",
          "q": "What two questions would you ask the hiring manager about this team? Why would the answers matter to you?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Ask about actual work and measures of success, and explain why."
        }
      ]
    ],
    [
      [
        {
          "topic": "Career choice",
          "q": "What experience first made you consider a career as a @role? What did you do to explore it?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Connect a specific experience to a concrete step you took."
        }
      ],
      [
        {
          "topic": "First month",
          "q": "If you joined @company next week, what would you try to accomplish in your first month? How would you measure progress?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Include a learning goal, a small deliverable and a feedback checkpoint."
        }
      ],
      [
        {
          "topic": "Transferable skills",
          "q": "Which experience outside your field prepared you for this @role position? How would you apply it here?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Show how one specific habit transfers to a real responsibility."
        }
      ],
      [
        {
          "topic": "Delegation",
          "q": "Tell me about a task you handed over to someone else. How did you make sure they could finish it independently?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Mention clear instructions, ownership and a handover check."
        }
      ],
      [
        {
          "topic": "Resourcefulness",
          "q": "You need information from a colleague who is away until after your deadline. How would you keep the work moving?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Look for alternate sources, flag assumptions and communicate risks early."
        }
      ],
      [
        {
          "topic": "Mentorship",
          "q": "What would you ask a mentor to help you improve during your first six months? How would you apply their advice?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Choose a focused skill and explain how you would practise it."
        }
      ],
      [
        {
          "topic": "Travel",
          "q": "If this role involved occasional client visits, what details would you need before agreeing to a schedule?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "State your availability honestly and clarify frequency, notice and support."
        }
      ],
      [
        {
          "topic": "Commitment",
          "q": "What would make you want to stay with a company for several years? Give one example of how you would contribute to that environment.",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Connect a workplace value to an action you can take."
        }
      ]
    ]
  ],
  "Data Analyst": [
    [
      [
        {
          "topic": "Project",
          "q": "Think about @project. What went into the system, what did you do with that input, and who used the result?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Describe the situation, your own action and what changed. Use a concrete outcome if available."
        },
        {
          "topic": "Project",
          "q": "Walk me through @project. What problem were you solving, which part did you build yourself, and how did you check that it worked?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Describe the situation, your own action and what changed. Use a concrete outcome if available."
        }
      ],
      [
        {
          "topic": "Résumé skill",
          "q": "Choose a task where you used @skill. What was the goal, how did you apply that skill, and how did you verify your work?",
          "criteria": "Task~task|project|needed|goal|problem|data|client;Method~used|built|created|applied|wrote|first|implemented|designed;Reason or validation~because|check|test|compare|verify|validat|faster|accur",
          "tip": "Describe one task, the specific feature you used and how you verified the output."
        }
      ],
      [
        {
          "topic": "Job description",
          "q": "The @role job description mentions @focus. Describe a specific task at @company where you could use it. What steps would you take, and how would you verify your result?",
          "criteria": "Use case~example|task|report|project|data|customer|user|business|problem;Process~first|then|use |apply|build|create|collect|identify;Verification~check|verify|test|validat|compar|review|feedback|metric",
          "tip": "Use a task from the job description. Describe the input, steps and one quality check."
        }
      ],
      [
        {
          "topic": "Data quality",
          "q": "As a @role, how would you investigate missing values before preparing a report?",
          "criteria": "Measure gaps~count|percent|missing rate|how many|null;Investigate~source|why|pattern|cause|reason|random;Treatment~drop|remove|fill|median|mean|imput|flag|blank|exclude",
          "tip": "Count gaps by column, examine why they occur and justify a treatment that avoids bias."
        },
        {
          "topic": "Data quality",
          "q": "A report at @company has missing entries. When would you fill them in or leave them blank?",
          "criteria": "Measure gaps~count|percent|missing rate|how many|null;Investigate~source|why|pattern|cause|reason|random;Treatment~drop|remove|fill|median|mean|imput|flag|blank|exclude",
          "tip": "Count gaps by column, examine why they occur and justify a treatment that avoids bias."
        }
      ],
      [
        {
          "topic": "SQL",
          "q": "Customers has IDs 1, 2 and 3. Orders has one order for customer 1 and two for customer 2. If you join on customer ID, how many rows do an inner join and a left join from Customers return? What happens to customer 3?",
          "criteria": "Matching rows~match|common|both;Left-side coverage~all|every|entire;Missing match~null|unmatched|no order|without",
          "tip": "An inner join keeps matching pairs. Multiple orders for one customer produce multiple rows. A left join retains every left row, using NULL for missing right-side values."
        },
        {
          "topic": "SQL",
          "q": "Customers contains customer_id and name. Orders contains order_id and customer_id. Which join would list every customer, including those without orders? How would an inner join change the result?",
          "criteria": "Matching rows~match|common|both;Left-side coverage~all|every|entire;Missing match~null|unmatched|no order|without",
          "tip": "An inner join keeps matching pairs. Multiple orders for one customer produce multiple rows. A left join retains every left row, using NULL for missing right-side values."
        }
      ],
      [
        {
          "topic": "Coding",
          "q": "Write a function in code or pseudocode that counts even integers, including zero. For example, [0, 3, 4, 7] should return 2. How would you handle an empty list?",
          "criteria": "Iteration~for |while|filter|loop|each;Even test~% 2|%2|mod 2|modulo|divisible by 2|& 1;Counting~+=|++|sum(|len(|count|increment|+ 1",
          "tip": "Try sum(1 for x in numbers if x % 2 == 0). Test an empty list and a list containing zero."
        },
        {
          "topic": "Coding",
          "q": "Write a function in any language or pseudocode that counts vowels (a, e, i, o, u) regardless of case. For example, “Apple” should return 2. What should your function return for an empty string?",
          "criteria": "Traversal~for |each|loop|while|filter;Vowel check~aeiou|vowel|a,e,i,o,u;Case handling~lower|upper|casefold|AEIOU and aeiou",
          "tip": "Try sum(1 for c in text.lower() if c in \"aeiou\"). Test an empty string and mixed case."
        },
        {
          "topic": "Coding",
          "q": "Given an array of integers, write code or pseudocode to count even values. For example, [-2, 1, 4] should return 2. How does your code handle negative numbers?",
          "criteria": "Iteration~for |while|filter|loop|each;Even test~% 2|%2|mod 2|modulo|divisible by 2|& 1;Counting~+=|++|sum(|len(|count|increment|+ 1",
          "tip": "Try sum(1 for x in numbers if x % 2 == 0). Test an empty list and a list containing zero."
        }
      ],
      [
        {
          "topic": "Object-oriented programming",
          "q": "How would you use a class and an object to represent a student?",
          "criteria": "Class definition~blueprint|template|structure|defines|design;Object definition~instance|concrete|specific|created from;Example~student|car|example|person|dog|account",
          "tip": "A class is a blueprint. An object is an instance. For example, Student defines a name attribute and Student(\"Asha\") creates one student."
        },
        {
          "topic": "Object-oriented programming",
          "q": "Explain the difference between a class and an object with a simple example.",
          "criteria": "Class definition~blueprint|template|structure|defines|design;Object definition~instance|concrete|specific|created from;Example~student|car|example|person|dog|account",
          "tip": "A class is a blueprint. An object is an instance. For example, Student defines a name attribute and Student(\"Asha\") creates one student."
        }
      ],
      [
        {
          "topic": "Testing",
          "q": "Choose one feature of @project. How would you test it with both typical data and an empty input, and what should happen in each case?",
          "criteria": "Typical case~normal|typical|valid input|standard|happy path;Edge case~edge|boundary|empty|missing|negative|invalid|null;Expected result~expect|compare|verify|assert|check|output",
          "tip": "Give a normal input and a boundary case, with the expected output for each."
        },
        {
          "topic": "Testing",
          "q": "For @project, describe one normal input and one invalid input. What output or error would you expect in each case?",
          "criteria": "Typical case~normal|typical|valid input|standard|happy path;Edge case~edge|boundary|empty|missing|negative|invalid|null;Expected result~expect|compare|verify|assert|check|output",
          "tip": "Give a normal input and a boundary case, with the expected output for each."
        }
      ]
    ],
    [
      [
        {
          "topic": "Tool selection",
          "q": "For @project, which tool did you choose over an alternative? Explain one advantage and one limitation.",
          "criteria": "Key point 1~choice|chose|used|tool;Key point 2~alternative|instead|compared|other;Key point 3~limit|drawback|cost|slower|trade",
          "tip": "Compare both tools against the same project requirement."
        }
      ],
      [
        {
          "topic": "Skill fundamentals",
          "q": "Your résumé mentions @skill. Explain one concept a beginner should learn first and demonstrate it with a small example.",
          "criteria": "Key point 1~means|used|allows|helps|is ;Key point 2~example|suppose|consider|using;Key point 3~result|output|return|show",
          "tip": "Define the concept, demonstrate it and show what the example produces."
        }
      ],
      [
        {
          "topic": "Acceptance criteria",
          "q": "Choose a responsibility from the @role job description. What two measurable checks would you use before calling that task complete?",
          "criteria": "Key point 1~task|report|data|project;Key point 2~check|measure|validat|test;Key point 3~target|threshold|percent|%|equal|match",
          "tip": "Define two checks and give a pass condition for each."
        }
      ],
      [
        {
          "topic": "Dashboard filters",
          "q": "In Power BI, a region slicer updates a chart but leaves the revenue card unchanged. What would you check first and how would you test the fix?",
          "criteria": "Key point 1~interaction|filter;Key point 2~relationship|dax|measure;Key point 3~test|compare|select",
          "tip": "Inspect visual interactions, relationships and any DAX that removes filters."
        }
      ],
      [
        {
          "topic": "SQL aggregation",
          "q": "Orders has columns customer_id, order_id and amount, with one row per order. Write a query to return customers whose total spending exceeds 5000.",
          "criteria": "Key point 1~sum;Key point 2~group by;Key point 3~having",
          "tip": "SELECT customer_id, SUM(amount) FROM Orders GROUP BY customer_id HAVING SUM(amount) > 5000."
        }
      ],
      [
        {
          "topic": "Coding · reversal",
          "q": "Write code or pseudocode to reverse a string without using a built-in reverse function. For example, Tony becomes ynoT. How would you handle an empty string?",
          "criteria": "Key point 1~for |while|loop|reversed;Key point 2~result|reverse|+|reversed;Key point 3~empty|\"\"|''|reversed",
          "tip": "Start with an empty result and prepend each character. An empty input returns an empty string."
        }
      ],
      [
        {
          "topic": "Encapsulation",
          "q": "A bank account balance should change only through valid deposits and withdrawals. How would encapsulation help you enforce that rule?",
          "criteria": "Key point 1~private|hidden|protect;Key point 2~method|deposit|withdraw;Key point 3~valid|positive|check",
          "tip": "Keep the balance private and validate amounts in public methods."
        }
      ],
      [
        {
          "topic": "Boundary cases",
          "q": "A discount applies to orders of at least 500. Which three whole-number totals would you test around the boundary, and what should happen for each?",
          "criteria": "Key point 1~499;Key point 2~500;Key point 3~501",
          "tip": "499 receives no discount. Both 500 and 501 qualify."
        }
      ]
    ],
    [
      [
        {
          "topic": "Project debugging",
          "q": "Think of a bug or incorrect result in @project. How did you narrow down the cause and verify your fix?",
          "criteria": "Key point 1~error|wrong|bug|issue;Key point 2~cause|debug|trace|log;Key point 3~test|verify|check|fixed",
          "tip": "Show the failing input, the cause and a repeatable check."
        }
      ],
      [
        {
          "topic": "Common mistakes",
          "q": "When working with @skill, what mistake could produce a believable but incorrect result? How would you catch it?",
          "criteria": "Key point 1~error|mistake|wrong|incorrect;Key point 2~result|output|cause|lead;Key point 3~compare|check|verify|test",
          "tip": "Give a specific mistake, its effect and an independent check."
        }
      ],
      [
        {
          "topic": "Requirements",
          "q": "At @company, two teams define an important metric differently. How would you work out which definition the @role team should use?",
          "criteria": "Key point 1~example|definition|compare;Key point 2~team|stakeholder|ask|business;Key point 3~document|agree|record|confirm",
          "tip": "Compare concrete examples, agree on the business purpose and record the decision."
        }
      ],
      [
        {
          "topic": "Statistics",
          "q": "Five delivery times in minutes are 10, 11, 12, 13 and 104. Which measure better represents a typical delivery, the mean or median? Calculate it and explain why.",
          "criteria": "Key point 1~median;Key point 2~12;Key point 3~outlier|extreme|skew|104",
          "tip": "The median is 12 minutes. The unusually long delivery pulls the mean up to 30."
        }
      ],
      [
        {
          "topic": "Excel",
          "q": "An Excel sheet has region in column A, product in B and sales in C. Which formula totals sales of Tea in the West region?",
          "criteria": "Key point 1~sumifs;Key point 2~west;Key point 3~tea",
          "tip": "Use =SUMIFS(C:C,A:A,\"West\",B:B,\"Tea\")."
        }
      ],
      [
        {
          "topic": "Coding · frequency",
          "q": "Write a function that counts how often each number occurs. For [3, 2, 3] the counts are 3 twice and 2 once. What data structure would you use?",
          "criteria": "Key point 1~dict|map|counter|{};Key point 2~for |loop|counter;Key point 3~+=|+ 1|+1|increment|counter",
          "tip": "Use a dictionary and increment the count for each number, starting from zero."
        }
      ],
      [
        {
          "topic": "Inheritance",
          "q": "A school system stores a name and email for both teachers and students. How could you use inheritance to avoid repeating these fields?",
          "criteria": "Key point 1~person|base|parent;Key point 2~inherit|child|subclass|derive;Key point 3~name|email|common",
          "tip": "Put common fields on Person and derive Teacher and Student with their own attributes."
        }
      ],
      [
        {
          "topic": "Regression testing",
          "q": "A change to a date filter has fixed one report but may affect others. What would you retest before releasing the change?",
          "criteria": "Key point 1~original|bug|fix;Key point 2~related|other|regression;Key point 3~expected|compare|baseline",
          "tip": "Retest the original failure and compare related reports with known expected values."
        }
      ]
    ],
    [
      [
        {
          "topic": "Project scope",
          "q": "If you had only a weekend to rebuild @project, which feature would you keep, which would you postpone, and why?",
          "criteria": "Key point 1~keep|first|core;Key point 2~postpone|later|delay|skip;Key point 3~because|time|value|user",
          "tip": "Prioritise the smallest useful deliverable and describe the trade-off."
        }
      ],
      [
        {
          "topic": "Skill limits",
          "q": "Describe a task where you would avoid using @skill. What would you use instead, and why?",
          "criteria": "Key point 1~limit|large|small|slow|avoid;Key point 2~instead|alternative|use ;Key point 3~because|faster|better|simpl",
          "tip": "Name the constraint, an alternative and its advantage."
        }
      ],
      [
        {
          "topic": "Planning",
          "q": "The job mentions @focus. Imagine you have one day to demonstrate it to the team. What would you build and what result would you show?",
          "criteria": "Key point 1~build|create|use|demo;Key point 2~input|sample|data;Key point 3~output|show|result|metric",
          "tip": "Choose a small task, describe its input and demonstrate a measurable output."
        }
      ],
      [
        {
          "topic": "Business metrics",
          "q": "An online store received 200 orders from 1,000 visits last week and 240 orders from 1,500 visits this week. How did the order rate per visit change?",
          "criteria": "Key point 1~20|0.2;Key point 2~16|0.16;Key point 3~drop|decreas|fell|lower|4",
          "tip": "It fell from 20% to 16%, a drop of four percentage points."
        }
      ],
      [
        {
          "topic": "Duplicate records",
          "q": "One order can contain several products. Why could deleting duplicate order IDs distort revenue, and what fields would you inspect first?",
          "criteria": "Key point 1~product|item|line;Key point 2~revenue|amount|sales|total;Key point 3~key|id|row|grain",
          "tip": "Check the grain and line identifier before removing repeated rows."
        }
      ],
      [
        {
          "topic": "Coding · maximum",
          "q": "Find the largest number in a nonempty list without using max. For [-5, -2, -9] the answer is -2. Write code or pseudocode and explain how you initialise the largest value.",
          "criteria": "Key point 1~first|[0]|infinity|inf;Key point 2~for |loop|while;Key point 3~>|larger|greater",
          "tip": "Initialise with the first element and replace it whenever a larger value appears."
        }
      ],
      [
        {
          "topic": "Polymorphism",
          "q": "Two classes, Circle and Rectangle, each have an area method. How can the same loop calculate both areas without checking the shape type?",
          "criteria": "Key point 1~area;Key point 2~loop|each|for ;Key point 3~polymorph|implement|override",
          "tip": "Call area on each object. Polymorphism selects the implementation for that shape."
        }
      ],
      [
        {
          "topic": "Reconciliation",
          "q": "A dashboard reports 520 sales while the source file shows 500. How would you identify the extra 20 records?",
          "criteria": "Key point 1~filter|date|period;Key point 2~duplicate|join;Key point 3~compare|id|match",
          "tip": "Match filters and time periods, inspect duplicates and compare IDs between sources."
        }
      ]
    ],
    [
      [
        {
          "topic": "Project handover",
          "q": "Someone else needs to run @project on a new laptop. What would you include in the setup guide, and how would they know it worked?",
          "criteria": "Key point 1~install|dependenc|version|environment;Key point 2~sample|example|input;Key point 3~expect|output|verify|check",
          "tip": "Cover dependencies, a sample input and the expected result."
        }
      ],
      [
        {
          "topic": "Practical workflow",
          "q": "Pick a repetitive task that involves @skill. Which part could you automate, and what would still need human review?",
          "criteria": "Key point 1~repeat|manual|daily|task;Key point 2~automat|script|schedule;Key point 3~review|human|check|judg",
          "tip": "Separate repeatable steps from decisions that require judgement."
        }
      ],
      [
        {
          "topic": "Handover",
          "q": "Choose one deliverable a @role might create at @company. How would you document its assumptions so another team could use it correctly?",
          "criteria": "Key point 1~team|user|audience;Key point 2~assum|limit|source;Key point 3~example|guide|document|explain",
          "tip": "Identify the audience, a key assumption and an example of correct usage."
        }
      ],
      [
        {
          "topic": "Visualisation",
          "q": "A manager wants to compare monthly revenue trends for three regions over a year. Which visual would you choose and how would you label it?",
          "criteria": "Key point 1~line;Key point 2~month|time;Key point 3~region|legend|colour|color",
          "tip": "Plot months horizontally and revenue vertically with a line for each region."
        }
      ],
      [
        {
          "topic": "Data modelling",
          "q": "A customer can place many orders. How would you connect Customers and Orders in Power BI, and which side must have unique customer IDs?",
          "criteria": "Key point 1~one|1:;Key point 2~many|multiple;Key point 3~customer|unique",
          "tip": "Use a one-to-many relationship from unique Customers to Orders on customer ID."
        }
      ],
      [
        {
          "topic": "Coding · duplicates",
          "q": "Write code or pseudocode that removes duplicates while preserving order. For [4, 2, 4, 1] return [4, 2, 1]. How will you remember values already processed?",
          "criteria": "Key point 1~set|seen|dict|not in;Key point 2~for |loop|fromkeys;Key point 3~append|add|list|push",
          "tip": "Track seen values in a set and append each new value to an output list."
        }
      ],
      [
        {
          "topic": "Constructors",
          "q": "When creating a Product object with a name and price, what should its constructor do? How would you handle a negative price?",
          "criteria": "Key point 1~initial|assign|set;Key point 2~name|price;Key point 3~reject|error|exception|valid",
          "tip": "Initialise both fields and reject an invalid price before accepting the object."
        }
      ],
      [
        {
          "topic": "Reliability",
          "q": "A scheduled task sometimes runs twice. How would you check whether the second run created duplicate records and prevent it happening again?",
          "criteria": "Key point 1~duplicate|count;Key point 2~id|key;Key point 3~unique|upsert|skip|idempoten",
          "tip": "Compare unique record keys and make repeated writes safe with an upsert or uniqueness rule."
        }
      ]
    ]
  ],
  "Data Scientist": [
    [
      [
        {
          "topic": "Project",
          "q": "Think about @project. What went into the system, what did you do with that input, and who used the result?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Describe the situation, your own action and what changed. Use a concrete outcome if available."
        },
        {
          "topic": "Project",
          "q": "Walk me through @project. What problem were you solving, which part did you build yourself, and how did you check that it worked?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Describe the situation, your own action and what changed. Use a concrete outcome if available."
        }
      ],
      [
        {
          "topic": "Résumé skill",
          "q": "Choose a task where you used @skill. What was the goal, how did you apply that skill, and how did you verify your work?",
          "criteria": "Task~task|project|needed|goal|problem|data|client;Method~used|built|created|applied|wrote|first|implemented|designed;Reason or validation~because|check|test|compare|verify|validat|faster|accur",
          "tip": "Describe one task, the specific feature you used and how you verified the output."
        }
      ],
      [
        {
          "topic": "Job description",
          "q": "The @role job description mentions @focus. Describe a specific task at @company where you could use it. What steps would you take, and how would you verify your result?",
          "criteria": "Use case~example|task|report|project|data|customer|user|business|problem;Process~first|then|use |apply|build|create|collect|identify;Verification~check|verify|test|validat|compar|review|feedback|metric",
          "tip": "Use a task from the job description. Describe the input, steps and one quality check."
        }
      ],
      [
        {
          "topic": "Model evaluation",
          "q": "A churn dataset contains 100 customers, and only five left. A model predicts that everyone stayed. What is its accuracy, why is that misleading, and which metric would help you check whether it catches customers who leave?",
          "criteria": "Accuracy~95|0.95;Missed churn~miss|minority|imbalance|none|no churn|zero|false negative;Metric~recall|sensitivity|f1",
          "tip": "Accuracy is 95%, but the model misses all five customers who left. Churn recall is zero."
        }
      ],
      [
        {
          "topic": "Training data",
          "q": "You want to predict house prices from past sales. Why should you reserve a test set, when should you fit preprocessing steps, and what could go wrong if you use the full dataset?",
          "criteria": "Generalization~unseen|new data|generaliz|generalis;Training split~training|train set;Leakage~leak|optimistic|bias|inflated",
          "tip": "Split first. Fit preprocessing on training data only and evaluate on unseen records to prevent leakage."
        }
      ],
      [
        {
          "topic": "Coding",
          "q": "Write a function in any language or pseudocode that counts vowels (a, e, i, o, u) regardless of case. For example, “Apple” should return 2. What should your function return for an empty string?",
          "criteria": "Traversal~for |each|loop|while|filter;Vowel check~aeiou|vowel|a,e,i,o,u;Case handling~lower|upper|casefold|AEIOU and aeiou",
          "tip": "Try sum(1 for c in text.lower() if c in \"aeiou\"). Test an empty string and mixed case."
        },
        {
          "topic": "Coding",
          "q": "Given an array of integers, write code or pseudocode to count even values. For example, [-2, 1, 4] should return 2. How does your code handle negative numbers?",
          "criteria": "Iteration~for |while|filter|loop|each;Even test~% 2|%2|mod 2|modulo|divisible by 2|& 1;Counting~+=|++|sum(|len(|count|increment|+ 1",
          "tip": "Try sum(1 for x in numbers if x % 2 == 0). Test an empty list and a list containing zero."
        },
        {
          "topic": "Coding",
          "q": "Write a function in code or pseudocode that counts even integers, including zero. For example, [0, 3, 4, 7] should return 2. How would you handle an empty list?",
          "criteria": "Iteration~for |while|filter|loop|each;Even test~% 2|%2|mod 2|modulo|divisible by 2|& 1;Counting~+=|++|sum(|len(|count|increment|+ 1",
          "tip": "Try sum(1 for x in numbers if x % 2 == 0). Test an empty list and a list containing zero."
        }
      ],
      [
        {
          "topic": "Object-oriented programming",
          "q": "How would you use a class and an object to represent a student?",
          "criteria": "Class definition~blueprint|template|structure|defines|design;Object definition~instance|concrete|specific|created from;Example~student|car|example|person|dog|account",
          "tip": "A class is a blueprint. An object is an instance. For example, Student defines a name attribute and Student(\"Asha\") creates one student."
        },
        {
          "topic": "Object-oriented programming",
          "q": "Explain the difference between a class and an object with a simple example.",
          "criteria": "Class definition~blueprint|template|structure|defines|design;Object definition~instance|concrete|specific|created from;Example~student|car|example|person|dog|account",
          "tip": "A class is a blueprint. An object is an instance. For example, Student defines a name attribute and Student(\"Asha\") creates one student."
        }
      ],
      [
        {
          "topic": "Testing",
          "q": "For @project, describe one normal input and one invalid input. What output or error would you expect in each case?",
          "criteria": "Typical case~normal|typical|valid input|standard|happy path;Edge case~edge|boundary|empty|missing|negative|invalid|null;Expected result~expect|compare|verify|assert|check|output",
          "tip": "Give a normal input and a boundary case, with the expected output for each."
        },
        {
          "topic": "Testing",
          "q": "Choose one feature of @project. How would you test it with both typical data and an empty input, and what should happen in each case?",
          "criteria": "Typical case~normal|typical|valid input|standard|happy path;Edge case~edge|boundary|empty|missing|negative|invalid|null;Expected result~expect|compare|verify|assert|check|output",
          "tip": "Give a normal input and a boundary case, with the expected output for each."
        }
      ]
    ],
    [
      [
        {
          "topic": "Tool selection",
          "q": "For @project, which tool did you choose over an alternative? Explain one advantage and one limitation.",
          "criteria": "Key point 1~choice|chose|used|tool;Key point 2~alternative|instead|compared|other;Key point 3~limit|drawback|cost|slower|trade",
          "tip": "Compare both tools against the same project requirement."
        }
      ],
      [
        {
          "topic": "Skill fundamentals",
          "q": "Your résumé mentions @skill. Explain one concept a beginner should learn first and demonstrate it with a small example.",
          "criteria": "Key point 1~means|used|allows|helps|is ;Key point 2~example|suppose|consider|using;Key point 3~result|output|return|show",
          "tip": "Define the concept, demonstrate it and show what the example produces."
        }
      ],
      [
        {
          "topic": "Acceptance criteria",
          "q": "Choose a responsibility from the @role job description. What two measurable checks would you use before calling that task complete?",
          "criteria": "Key point 1~task|report|data|project;Key point 2~check|measure|validat|test;Key point 3~target|threshold|percent|%|equal|match",
          "tip": "Define two checks and give a pass condition for each."
        }
      ],
      [
        {
          "topic": "Overfitting",
          "q": "A classifier scores 99% on training data and 72% on validation data. What might explain this gap, and what would you try first?",
          "criteria": "Key point 1~overfit|variance;Key point 2~simple|regulariz|regularis|depth;Key point 3~validat|compare|test",
          "tip": "Check for overfitting and compare a simpler model on the same split."
        }
      ],
      [
        {
          "topic": "Classification",
          "q": "A spam filter flags genuine emails as spam. Are these false positives or false negatives if spam is the positive class? How might you reduce them?",
          "criteria": "Key point 1~false positive;Key point 2~threshold|cutoff;Key point 3~raise|increase|higher",
          "tip": "False positives can fall when the threshold is raised, possibly reducing recall."
        }
      ],
      [
        {
          "topic": "Coding · reversal",
          "q": "Write code or pseudocode to reverse a string without using a built-in reverse function. For example, Tony becomes ynoT. How would you handle an empty string?",
          "criteria": "Key point 1~for |while|loop|reversed;Key point 2~result|reverse|+|reversed;Key point 3~empty|\"\"|''|reversed",
          "tip": "Start with an empty result and prepend each character. An empty input returns an empty string."
        }
      ],
      [
        {
          "topic": "Encapsulation",
          "q": "A bank account balance should change only through valid deposits and withdrawals. How would encapsulation help you enforce that rule?",
          "criteria": "Key point 1~private|hidden|protect;Key point 2~method|deposit|withdraw;Key point 3~valid|positive|check",
          "tip": "Keep the balance private and validate amounts in public methods."
        }
      ],
      [
        {
          "topic": "Boundary cases",
          "q": "A discount applies to orders of at least 500. Which three whole-number totals would you test around the boundary, and what should happen for each?",
          "criteria": "Key point 1~499;Key point 2~500;Key point 3~501",
          "tip": "499 receives no discount. Both 500 and 501 qualify."
        }
      ]
    ],
    [
      [
        {
          "topic": "Project debugging",
          "q": "Think of a bug or incorrect result in @project. How did you narrow down the cause and verify your fix?",
          "criteria": "Key point 1~error|wrong|bug|issue;Key point 2~cause|debug|trace|log;Key point 3~test|verify|check|fixed",
          "tip": "Show the failing input, the cause and a repeatable check."
        }
      ],
      [
        {
          "topic": "Common mistakes",
          "q": "When working with @skill, what mistake could produce a believable but incorrect result? How would you catch it?",
          "criteria": "Key point 1~error|mistake|wrong|incorrect;Key point 2~result|output|cause|lead;Key point 3~compare|check|verify|test",
          "tip": "Give a specific mistake, its effect and an independent check."
        }
      ],
      [
        {
          "topic": "Requirements",
          "q": "At @company, two teams define an important metric differently. How would you work out which definition the @role team should use?",
          "criteria": "Key point 1~example|definition|compare;Key point 2~team|stakeholder|ask|business;Key point 3~document|agree|record|confirm",
          "tip": "Compare concrete examples, agree on the business purpose and record the decision."
        }
      ],
      [
        {
          "topic": "Regression",
          "q": "You predict house prices. One extremely expensive property has a huge prediction error. Which is affected more, MAE or RMSE, and why?",
          "criteria": "Key point 1~rmse;Key point 2~squar;Key point 3~large|outlier|weight",
          "tip": "RMSE squares errors before averaging, giving large errors more influence."
        }
      ],
      [
        {
          "topic": "Clustering",
          "q": "A customer dataset contains annual income in rupees and age in years. Why might you scale these features before using K-means?",
          "criteria": "Key point 1~income|range;Key point 2~distance|dominat;Key point 3~scal|standard|normaliz",
          "tip": "Income can dominate distance calculations. Standardise both features first."
        }
      ],
      [
        {
          "topic": "Coding · frequency",
          "q": "Write a function that counts how often each number occurs. For [3, 2, 3] the counts are 3 twice and 2 once. What data structure would you use?",
          "criteria": "Key point 1~dict|map|counter|{};Key point 2~for |loop|counter;Key point 3~+=|+ 1|+1|increment|counter",
          "tip": "Use a dictionary and increment the count for each number, starting from zero."
        }
      ],
      [
        {
          "topic": "Inheritance",
          "q": "A school system stores a name and email for both teachers and students. How could you use inheritance to avoid repeating these fields?",
          "criteria": "Key point 1~person|base|parent;Key point 2~inherit|child|subclass|derive;Key point 3~name|email|common",
          "tip": "Put common fields on Person and derive Teacher and Student with their own attributes."
        }
      ],
      [
        {
          "topic": "Regression testing",
          "q": "A change to a date filter has fixed one report but may affect others. What would you retest before releasing the change?",
          "criteria": "Key point 1~original|bug|fix;Key point 2~related|other|regression;Key point 3~expected|compare|baseline",
          "tip": "Retest the original failure and compare related reports with known expected values."
        }
      ]
    ],
    [
      [
        {
          "topic": "Project scope",
          "q": "If you had only a weekend to rebuild @project, which feature would you keep, which would you postpone, and why?",
          "criteria": "Key point 1~keep|first|core;Key point 2~postpone|later|delay|skip;Key point 3~because|time|value|user",
          "tip": "Prioritise the smallest useful deliverable and describe the trade-off."
        }
      ],
      [
        {
          "topic": "Skill limits",
          "q": "Describe a task where you would avoid using @skill. What would you use instead, and why?",
          "criteria": "Key point 1~limit|large|small|slow|avoid;Key point 2~instead|alternative|use ;Key point 3~because|faster|better|simpl",
          "tip": "Name the constraint, an alternative and its advantage."
        }
      ],
      [
        {
          "topic": "Planning",
          "q": "The job mentions @focus. Imagine you have one day to demonstrate it to the team. What would you build and what result would you show?",
          "criteria": "Key point 1~build|create|use|demo;Key point 2~input|sample|data;Key point 3~output|show|result|metric",
          "tip": "Choose a small task, describe its input and demonstrate a measurable output."
        }
      ],
      [
        {
          "topic": "Features",
          "q": "For a churn prediction made on 1 June, can you use a cancellation date recorded on 10 June? Explain your reasoning.",
          "criteria": "Key point 1~no|exclude|avoid;Key point 2~future|later|unavailable;Key point 3~leak|prediction|time",
          "tip": "Exclude information that would be unavailable at prediction time to avoid leakage."
        }
      ],
      [
        {
          "topic": "Baselines",
          "q": "Before training a complex model to predict delivery time, what simple prediction would you compare it against and how would you measure improvement?",
          "criteria": "Key point 1~median|mean|average;Key point 2~mae|error;Key point 3~test|unseen|holdout",
          "tip": "Use the historical median and compare mean absolute errors on unseen deliveries."
        }
      ],
      [
        {
          "topic": "Coding · maximum",
          "q": "Find the largest number in a nonempty list without using max. For [-5, -2, -9] the answer is -2. Write code or pseudocode and explain how you initialise the largest value.",
          "criteria": "Key point 1~first|[0]|infinity|inf;Key point 2~for |loop|while;Key point 3~>|larger|greater",
          "tip": "Initialise with the first element and replace it whenever a larger value appears."
        }
      ],
      [
        {
          "topic": "Polymorphism",
          "q": "Two classes, Circle and Rectangle, each have an area method. How can the same loop calculate both areas without checking the shape type?",
          "criteria": "Key point 1~area;Key point 2~loop|each|for ;Key point 3~polymorph|implement|override",
          "tip": "Call area on each object. Polymorphism selects the implementation for that shape."
        }
      ],
      [
        {
          "topic": "Reconciliation",
          "q": "A dashboard reports 520 sales while the source file shows 500. How would you identify the extra 20 records?",
          "criteria": "Key point 1~filter|date|period;Key point 2~duplicate|join;Key point 3~compare|id|match",
          "tip": "Match filters and time periods, inspect duplicates and compare IDs between sources."
        }
      ]
    ],
    [
      [
        {
          "topic": "Project handover",
          "q": "Someone else needs to run @project on a new laptop. What would you include in the setup guide, and how would they know it worked?",
          "criteria": "Key point 1~install|dependenc|version|environment;Key point 2~sample|example|input;Key point 3~expect|output|verify|check",
          "tip": "Cover dependencies, a sample input and the expected result."
        }
      ],
      [
        {
          "topic": "Practical workflow",
          "q": "Pick a repetitive task that involves @skill. Which part could you automate, and what would still need human review?",
          "criteria": "Key point 1~repeat|manual|daily|task;Key point 2~automat|script|schedule;Key point 3~review|human|check|judg",
          "tip": "Separate repeatable steps from decisions that require judgement."
        }
      ],
      [
        {
          "topic": "Handover",
          "q": "Choose one deliverable a @role might create at @company. How would you document its assumptions so another team could use it correctly?",
          "criteria": "Key point 1~team|user|audience;Key point 2~assum|limit|source;Key point 3~example|guide|document|explain",
          "tip": "Identify the audience, a key assumption and an example of correct usage."
        }
      ],
      [
        {
          "topic": "Model monitoring",
          "q": "Your model performed well last year, but customer behaviour has changed. What would you measure before deciding to retrain?",
          "criteria": "Key point 1~drift|distribution;Key point 2~label|accuracy|recall|error;Key point 3~baseline|compare|previous",
          "tip": "Check input drift and compare recent labelled performance with a baseline."
        }
      ],
      [
        {
          "topic": "Text processing",
          "q": "In a sentiment model, why could removing the word “not” cause problems? Give an example and suggest a preprocessing change.",
          "criteria": "Key point 1~negative|opposite|negation;Key point 2~good|like|happy|example;Key point 3~keep|retain|bigram|pair",
          "tip": "Compare good and not good, then retain negation or use word pairs."
        }
      ],
      [
        {
          "topic": "Coding · duplicates",
          "q": "Write code or pseudocode that removes duplicates while preserving order. For [4, 2, 4, 1] return [4, 2, 1]. How will you remember values already processed?",
          "criteria": "Key point 1~set|seen|dict|not in;Key point 2~for |loop|fromkeys;Key point 3~append|add|list|push",
          "tip": "Track seen values in a set and append each new value to an output list."
        }
      ],
      [
        {
          "topic": "Constructors",
          "q": "When creating a Product object with a name and price, what should its constructor do? How would you handle a negative price?",
          "criteria": "Key point 1~initial|assign|set;Key point 2~name|price;Key point 3~reject|error|exception|valid",
          "tip": "Initialise both fields and reject an invalid price before accepting the object."
        }
      ],
      [
        {
          "topic": "Reliability",
          "q": "A scheduled task sometimes runs twice. How would you check whether the second run created duplicate records and prevent it happening again?",
          "criteria": "Key point 1~duplicate|count;Key point 2~id|key;Key point 3~unique|upsert|skip|idempoten",
          "tip": "Compare unique record keys and make repeated writes safe with an upsert or uniqueness rule."
        }
      ]
    ]
  ],
  "Developer": [
    [
      [
        {
          "topic": "Project",
          "q": "Think about @project. What went into the system, what did you do with that input, and who used the result?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Describe the situation, your own action and what changed. Use a concrete outcome if available."
        },
        {
          "topic": "Project",
          "q": "Walk me through @project. What problem were you solving, which part did you build yourself, and how did you check that it worked?",
          "criteria": "Context~when|during|project|team|task|situation|deadline|problem;Your action~i |my |first|would|decided|asked;Outcome or check~result|learn|improv|reduc|check|verify|feedback|ensure|finally|%|measur|saved|outcome",
          "tip": "Describe the situation, your own action and what changed. Use a concrete outcome if available."
        }
      ],
      [
        {
          "topic": "Résumé skill",
          "q": "Choose a task where you used @skill. What was the goal, how did you apply that skill, and how did you verify your work?",
          "criteria": "Task~task|project|needed|goal|problem|data|client;Method~used|built|created|applied|wrote|first|implemented|designed;Reason or validation~because|check|test|compare|verify|validat|faster|accur",
          "tip": "Describe one task, the specific feature you used and how you verified the output."
        }
      ],
      [
        {
          "topic": "Job description",
          "q": "The @role job description mentions @focus. Describe a specific task at @company where you could use it. What steps would you take, and how would you verify your result?",
          "criteria": "Use case~example|task|report|project|data|customer|user|business|problem;Process~first|then|use |apply|build|create|collect|identify;Verification~check|verify|test|validat|compar|review|feedback|metric",
          "tip": "Use a task from the job description. Describe the input, steps and one quality check."
        }
      ],
      [
        {
          "topic": "Role scenario",
          "q": "A user reports a problem with your work as a @role. How would you reproduce and resolve it?",
          "criteria": "Reproduce~reproduc|repeat|input|example;Diagnose~debug|trace|log|cause|isolat|investigate;Validate~test|verify|check|confirm",
          "tip": "Reproduce the issue with a small input, isolate the cause and retest the fix."
        },
        {
          "topic": "Role scenario",
          "q": "How would you investigate a result that looks wrong in your @role work?",
          "criteria": "Reproduce~reproduc|repeat|input|example;Diagnose~debug|trace|log|cause|isolat|investigate;Validate~test|verify|check|confirm",
          "tip": "Reproduce the issue with a small input, isolate the cause and retest the fix."
        }
      ],
      [
        {
          "topic": "Programming",
          "q": "What is a function, and why would you use one?",
          "criteria": "Reusable block~block|reuse|reusab|repeat;Input or output~parameter|argument|input|return|output;Example~example|add|sum|calculate|def |multiply",
          "tip": "A function packages reusable logic. Show how add(a, b) returns a sum."
        },
        {
          "topic": "Programming",
          "q": "Explain functions to a beginner using an example.",
          "criteria": "Reusable block~block|reuse|reusab|repeat;Input or output~parameter|argument|input|return|output;Example~example|add|sum|calculate|def |multiply",
          "tip": "A function packages reusable logic. Show how add(a, b) returns a sum."
        }
      ],
      [
        {
          "topic": "Coding",
          "q": "Write a function in any language or pseudocode that counts vowels (a, e, i, o, u) regardless of case. For example, “Apple” should return 2. What should your function return for an empty string?",
          "criteria": "Traversal~for |each|loop|while|filter;Vowel check~aeiou|vowel|a,e,i,o,u;Case handling~lower|upper|casefold|AEIOU and aeiou",
          "tip": "Try sum(1 for c in text.lower() if c in \"aeiou\"). Test an empty string and mixed case."
        },
        {
          "topic": "Coding",
          "q": "Write a function in code or pseudocode that counts even integers, including zero. For example, [0, 3, 4, 7] should return 2. How would you handle an empty list?",
          "criteria": "Iteration~for |while|filter|loop|each;Even test~% 2|%2|mod 2|modulo|divisible by 2|& 1;Counting~+=|++|sum(|len(|count|increment|+ 1",
          "tip": "Try sum(1 for x in numbers if x % 2 == 0). Test an empty list and a list containing zero."
        },
        {
          "topic": "Coding",
          "q": "Given an array of integers, write code or pseudocode to count even values. For example, [-2, 1, 4] should return 2. How does your code handle negative numbers?",
          "criteria": "Iteration~for |while|filter|loop|each;Even test~% 2|%2|mod 2|modulo|divisible by 2|& 1;Counting~+=|++|sum(|len(|count|increment|+ 1",
          "tip": "Try sum(1 for x in numbers if x % 2 == 0). Test an empty list and a list containing zero."
        }
      ],
      [
        {
          "topic": "Object-oriented programming",
          "q": "Explain the difference between a class and an object with a simple example.",
          "criteria": "Class definition~blueprint|template|structure|defines|design;Object definition~instance|concrete|specific|created from;Example~student|car|example|person|dog|account",
          "tip": "A class is a blueprint. An object is an instance. For example, Student defines a name attribute and Student(\"Asha\") creates one student."
        },
        {
          "topic": "Object-oriented programming",
          "q": "How would you use a class and an object to represent a student?",
          "criteria": "Class definition~blueprint|template|structure|defines|design;Object definition~instance|concrete|specific|created from;Example~student|car|example|person|dog|account",
          "tip": "A class is a blueprint. An object is an instance. For example, Student defines a name attribute and Student(\"Asha\") creates one student."
        }
      ],
      [
        {
          "topic": "Testing",
          "q": "Choose one feature of @project. How would you test it with both typical data and an empty input, and what should happen in each case?",
          "criteria": "Typical case~normal|typical|valid input|standard|happy path;Edge case~edge|boundary|empty|missing|negative|invalid|null;Expected result~expect|compare|verify|assert|check|output",
          "tip": "Give a normal input and a boundary case, with the expected output for each."
        },
        {
          "topic": "Testing",
          "q": "For @project, describe one normal input and one invalid input. What output or error would you expect in each case?",
          "criteria": "Typical case~normal|typical|valid input|standard|happy path;Edge case~edge|boundary|empty|missing|negative|invalid|null;Expected result~expect|compare|verify|assert|check|output",
          "tip": "Give a normal input and a boundary case, with the expected output for each."
        }
      ]
    ],
    [
      [
        {
          "topic": "Tool selection",
          "q": "For @project, which tool did you choose over an alternative? Explain one advantage and one limitation.",
          "criteria": "Key point 1~choice|chose|used|tool;Key point 2~alternative|instead|compared|other;Key point 3~limit|drawback|cost|slower|trade",
          "tip": "Compare both tools against the same project requirement."
        }
      ],
      [
        {
          "topic": "Skill fundamentals",
          "q": "Your résumé mentions @skill. Explain one concept a beginner should learn first and demonstrate it with a small example.",
          "criteria": "Key point 1~means|used|allows|helps|is ;Key point 2~example|suppose|consider|using;Key point 3~result|output|return|show",
          "tip": "Define the concept, demonstrate it and show what the example produces."
        }
      ],
      [
        {
          "topic": "Acceptance criteria",
          "q": "Choose a responsibility from the @role job description. What two measurable checks would you use before calling that task complete?",
          "criteria": "Key point 1~task|report|data|project;Key point 2~check|measure|validat|test;Key point 3~target|threshold|percent|%|equal|match",
          "tip": "Define two checks and give a pass condition for each."
        }
      ],
      [
        {
          "topic": "Input validation",
          "q": "A signup form accepts an empty email address. Where should you validate it, and what should happen when validation fails?",
          "criteria": "Key point 1~server|backend;Key point 2~client|form|frontend;Key point 3~error|message|reject",
          "tip": "Validate on the server and give immediate, clear feedback in the form."
        }
      ],
      [
        {
          "topic": "Data structures",
          "q": "You need to look up student names by unique roll number. Would you use a list or a dictionary? Show one example lookup.",
          "criteria": "Key point 1~dict|map;Key point 2~key|roll;Key point 3~name|value",
          "tip": "Use roll numbers as dictionary keys and names as values."
        }
      ],
      [
        {
          "topic": "Coding · reversal",
          "q": "Write code or pseudocode to reverse a string without using a built-in reverse function. For example, Tony becomes ynoT. How would you handle an empty string?",
          "criteria": "Key point 1~for |while|loop|reversed;Key point 2~result|reverse|+|reversed;Key point 3~empty|\"\"|''|reversed",
          "tip": "Start with an empty result and prepend each character. An empty input returns an empty string."
        }
      ],
      [
        {
          "topic": "Encapsulation",
          "q": "A bank account balance should change only through valid deposits and withdrawals. How would encapsulation help you enforce that rule?",
          "criteria": "Key point 1~private|hidden|protect;Key point 2~method|deposit|withdraw;Key point 3~valid|positive|check",
          "tip": "Keep the balance private and validate amounts in public methods."
        }
      ],
      [
        {
          "topic": "Boundary cases",
          "q": "A discount applies to orders of at least 500. Which three whole-number totals would you test around the boundary, and what should happen for each?",
          "criteria": "Key point 1~499;Key point 2~500;Key point 3~501",
          "tip": "499 receives no discount. Both 500 and 501 qualify."
        }
      ]
    ],
    [
      [
        {
          "topic": "Project debugging",
          "q": "Think of a bug or incorrect result in @project. How did you narrow down the cause and verify your fix?",
          "criteria": "Key point 1~error|wrong|bug|issue;Key point 2~cause|debug|trace|log;Key point 3~test|verify|check|fixed",
          "tip": "Show the failing input, the cause and a repeatable check."
        }
      ],
      [
        {
          "topic": "Common mistakes",
          "q": "When working with @skill, what mistake could produce a believable but incorrect result? How would you catch it?",
          "criteria": "Key point 1~error|mistake|wrong|incorrect;Key point 2~result|output|cause|lead;Key point 3~compare|check|verify|test",
          "tip": "Give a specific mistake, its effect and an independent check."
        }
      ],
      [
        {
          "topic": "Requirements",
          "q": "At @company, two teams define an important metric differently. How would you work out which definition the @role team should use?",
          "criteria": "Key point 1~example|definition|compare;Key point 2~team|stakeholder|ask|business;Key point 3~document|agree|record|confirm",
          "tip": "Compare concrete examples, agree on the business purpose and record the decision."
        }
      ],
      [
        {
          "topic": "Performance",
          "q": "A page loads slowly only when there are thousands of records. How would you locate the bottleneck and test an improvement?",
          "criteria": "Key point 1~time|measure|profile;Key point 2~page|paginat|limit;Key point 3~compare|test|before",
          "tip": "Measure request and rendering times, try pagination and compare the same workload."
        }
      ],
      [
        {
          "topic": "Loops",
          "q": "When would you choose a while loop over a for loop? Give an example and explain how the loop stops.",
          "criteria": "Key point 1~condition|unknown;Key point 2~until|while;Key point 3~stop|break|false",
          "tip": "Use a condition when the number of iterations is unknown and ensure it changes."
        }
      ],
      [
        {
          "topic": "Coding · frequency",
          "q": "Write a function that counts how often each number occurs. For [3, 2, 3] the counts are 3 twice and 2 once. What data structure would you use?",
          "criteria": "Key point 1~dict|map|counter|{};Key point 2~for |loop|counter;Key point 3~+=|+ 1|+1|increment|counter",
          "tip": "Use a dictionary and increment the count for each number, starting from zero."
        }
      ],
      [
        {
          "topic": "Inheritance",
          "q": "A school system stores a name and email for both teachers and students. How could you use inheritance to avoid repeating these fields?",
          "criteria": "Key point 1~person|base|parent;Key point 2~inherit|child|subclass|derive;Key point 3~name|email|common",
          "tip": "Put common fields on Person and derive Teacher and Student with their own attributes."
        }
      ],
      [
        {
          "topic": "Regression testing",
          "q": "A change to a date filter has fixed one report but may affect others. What would you retest before releasing the change?",
          "criteria": "Key point 1~original|bug|fix;Key point 2~related|other|regression;Key point 3~expected|compare|baseline",
          "tip": "Retest the original failure and compare related reports with known expected values."
        }
      ]
    ],
    [
      [
        {
          "topic": "Project scope",
          "q": "If you had only a weekend to rebuild @project, which feature would you keep, which would you postpone, and why?",
          "criteria": "Key point 1~keep|first|core;Key point 2~postpone|later|delay|skip;Key point 3~because|time|value|user",
          "tip": "Prioritise the smallest useful deliverable and describe the trade-off."
        }
      ],
      [
        {
          "topic": "Skill limits",
          "q": "Describe a task where you would avoid using @skill. What would you use instead, and why?",
          "criteria": "Key point 1~limit|large|small|slow|avoid;Key point 2~instead|alternative|use ;Key point 3~because|faster|better|simpl",
          "tip": "Name the constraint, an alternative and its advantage."
        }
      ],
      [
        {
          "topic": "Planning",
          "q": "The job mentions @focus. Imagine you have one day to demonstrate it to the team. What would you build and what result would you show?",
          "criteria": "Key point 1~build|create|use|demo;Key point 2~input|sample|data;Key point 3~output|show|result|metric",
          "tip": "Choose a small task, describe its input and demonstrate a measurable output."
        }
      ],
      [
        {
          "topic": "Data storage",
          "q": "A task list disappears when you refresh the page. Why might that happen and how could you preserve the tasks?",
          "criteria": "Key point 1~state|memory|variable;Key point 2~storage|database|save;Key point 3~refresh|load|retrieve",
          "tip": "Explain in-memory state and choose persistent storage appropriate to the user."
        }
      ],
      [
        {
          "topic": "Parameters",
          "q": "Write a function signature for calculating a discounted price. Which inputs would it take, and what should it return for 200 at 10% off?",
          "criteria": "Key point 1~price;Key point 2~percent|discount;Key point 3~180",
          "tip": "Take price and percentage and return price times one minus percentage divided by 100."
        }
      ],
      [
        {
          "topic": "Coding · maximum",
          "q": "Find the largest number in a nonempty list without using max. For [-5, -2, -9] the answer is -2. Write code or pseudocode and explain how you initialise the largest value.",
          "criteria": "Key point 1~first|[0]|infinity|inf;Key point 2~for |loop|while;Key point 3~>|larger|greater",
          "tip": "Initialise with the first element and replace it whenever a larger value appears."
        }
      ],
      [
        {
          "topic": "Polymorphism",
          "q": "Two classes, Circle and Rectangle, each have an area method. How can the same loop calculate both areas without checking the shape type?",
          "criteria": "Key point 1~area;Key point 2~loop|each|for ;Key point 3~polymorph|implement|override",
          "tip": "Call area on each object. Polymorphism selects the implementation for that shape."
        }
      ],
      [
        {
          "topic": "Reconciliation",
          "q": "A dashboard reports 520 sales while the source file shows 500. How would you identify the extra 20 records?",
          "criteria": "Key point 1~filter|date|period;Key point 2~duplicate|join;Key point 3~compare|id|match",
          "tip": "Match filters and time periods, inspect duplicates and compare IDs between sources."
        }
      ]
    ],
    [
      [
        {
          "topic": "Project handover",
          "q": "Someone else needs to run @project on a new laptop. What would you include in the setup guide, and how would they know it worked?",
          "criteria": "Key point 1~install|dependenc|version|environment;Key point 2~sample|example|input;Key point 3~expect|output|verify|check",
          "tip": "Cover dependencies, a sample input and the expected result."
        }
      ],
      [
        {
          "topic": "Practical workflow",
          "q": "Pick a repetitive task that involves @skill. Which part could you automate, and what would still need human review?",
          "criteria": "Key point 1~repeat|manual|daily|task;Key point 2~automat|script|schedule;Key point 3~review|human|check|judg",
          "tip": "Separate repeatable steps from decisions that require judgement."
        }
      ],
      [
        {
          "topic": "Handover",
          "q": "Choose one deliverable a @role might create at @company. How would you document its assumptions so another team could use it correctly?",
          "criteria": "Key point 1~team|user|audience;Key point 2~assum|limit|source;Key point 3~example|guide|document|explain",
          "tip": "Identify the audience, a key assumption and an example of correct usage."
        }
      ],
      [
        {
          "topic": "Error handling",
          "q": "A weather app sometimes receives no response from its data provider. What should the user see, and how should the app recover?",
          "criteria": "Key point 1~timeout|wait;Key point 2~message|error;Key point 3~retry|again|cache",
          "tip": "Set a timeout, show a clear message and provide a retry option."
        }
      ],
      [
        {
          "topic": "Debugging",
          "q": "A loop meant to process five entries handles only four. What would you inspect and how would you confirm your fix?",
          "criteria": "Key point 1~index|range|bound;Key point 2~last|end;Key point 3~test|check|print",
          "tip": "Check index boundaries and test the first and last elements."
        }
      ],
      [
        {
          "topic": "Coding · duplicates",
          "q": "Write code or pseudocode that removes duplicates while preserving order. For [4, 2, 4, 1] return [4, 2, 1]. How will you remember values already processed?",
          "criteria": "Key point 1~set|seen|dict|not in;Key point 2~for |loop|fromkeys;Key point 3~append|add|list|push",
          "tip": "Track seen values in a set and append each new value to an output list."
        }
      ],
      [
        {
          "topic": "Constructors",
          "q": "When creating a Product object with a name and price, what should its constructor do? How would you handle a negative price?",
          "criteria": "Key point 1~initial|assign|set;Key point 2~name|price;Key point 3~reject|error|exception|valid",
          "tip": "Initialise both fields and reject an invalid price before accepting the object."
        }
      ],
      [
        {
          "topic": "Reliability",
          "q": "A scheduled task sometimes runs twice. How would you check whether the second run created duplicate records and prevent it happening again?",
          "criteria": "Key point 1~duplicate|count;Key point 2~id|key;Key point 3~unique|upsert|skip|idempoten",
          "tip": "Compare unique record keys and make repeated writes safe with an upsert or uniqueness rule."
        }
      ]
    ]
  ]
};

const tasks = {
  "Power BI": "a dashboard where selecting a region should update total sales",
  "SQL": "a report that counts each customer only once, even if they placed several orders",
  "Excel": "a monthly sales summary grouped by region",
  "Python": "a script that reads a CSV file and flags rows with missing values",
  "Tableau": "a chart comparing monthly sales across regions",
  "Pandas": "a table that shows the average order value for each city",
  "Machine Learning": "a model that predicts whether a customer will cancel a subscription",
  "Java": "a program that stores student names and calculates average marks",
  "JavaScript": "a registration form that checks an email address before submission",
  "React": "a search box that filters a list as the user types",
  "DAX": "a measure that calculates revenue for the selected year",
  "Statistics": "a comparison of typical salaries when a few salaries are unusually high"
};

const skillList = [
  "Power BI",
  "Tableau",
  "Python",
  "SQL",
  "Excel",
  "Pandas",
  "NumPy",
  "DAX",
  "JavaScript",
  "Java",
  "C#",
  "C++",
  "React",
  "Flask",
  "Django",
  "AWS",
  "Azure",
  "Git",
  "Docker",
  "Machine Learning",
  "Deep Learning",
  "NLP",
  "Statistics",
  "Data Visualization",
  "Data Cleaning",
  "MySQL",
  "PostgreSQL",
  "HTML",
  "CSS",
  "R",
  "Spark",
  "MongoDB",
  "APIs",
  "Testing",
  "Marketing",
  "Communication",
  "Forecasting",
  "Agile",
  "Figma",
  "Salesforce",
  "Jira",
  "Linux",
  "PowerPoint"
];
