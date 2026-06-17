# Talent Bridge 3-5 Minute Demo Video Guide

This document is written for Mousumi to use while recording the project video.

The target video length is 4 minutes 30 seconds. The allowed range is 3 to 5 minutes, so do not go below 3 minutes and do not cross 5 minutes.

The goal of the video is not to show every button. The goal is to clearly explain:

1. Who you are.
2. What project you built.
3. What problem it solves.
4. What tech stack you used.
5. What your contribution was.
6. What the biggest technical challenge was.
7. How the website proves the project works.

## Demo URL And Accounts

Use this local URL:

```text
http://localhost:3001
```

Demo accounts:

```text
University:
university@demo.com
Password123

Company:
company@demo.com
Password123

Student:
student@demo.com
Password123
```

Use these accounts only for the demo recording.

## Before Recording

Make sure the full app is running before starting the video recording.

Expected local services:

```text
Frontend: http://localhost:3001
Backend:  http://localhost:5051
MongoDB:  localhost:27018
```

The demo data includes:

```text
8 students
3 companies
6 placements
2 upcoming placement drives
```

Important recording rules:

1. Do not show `.env` files or API keys.
2. Do not explain the code line by line.
3. Do not click Delete buttons.
4. Do not upload any real personal file.
5. Do not spend too much time typing login credentials.
6. Keep the browser zoom around 90% or 100%.
7. Keep the script open on another screen or printed.
8. If a page takes a second to load, pause silently instead of saying "it is loading."

## Best Recording Structure

Use this exact structure:

```text
0:00-0:20   Introduction
0:20-0:45   Problem and tech stack
0:45-2:20   University dashboard flow
2:20-3:10   Company recruiter flow
3:10-4:00   Student flow
4:00-4:40   Biggest technical challenge
4:40-4:55   Closing
```

This gives you a safe 4 minute 40 second video, which is inside the 3-5 minute limit.

## Main Message To Communicate

The project is Talent Bridge, a full-stack placement management platform.

The main story:

```text
Talent Bridge connects students, universities, and companies in one placement workflow.
Students can find jobs and prepare for interviews.
Companies can search candidates, manage jobs, and track interviews.
Universities can manage student records, track placements, run placement drives, and view analytics.
```

The strongest part of the project is the university dashboard because it proves that backend data is connected to real placement analytics.

## What To Show And What To Say

### Segment 1: Introduction

Time target: 0:00-0:20

Page to show:

```text
http://localhost:3001
```

What to do:

1. Start on the Talent Bridge landing page.
2. Keep the cursor still for the first few seconds.
3. Then move toward the Login button.

Exact script:

```text
Hi, I am Mousumi. The most technically challenging project I have built is Talent Bridge, a full-stack placement management platform.

It is designed to connect three sides of campus hiring: students, universities, and companies.
```

What this segment proves:

```text
You are introducing yourself and naming the project clearly.
You are also immediately explaining that the project has three user roles.
```

### Segment 2: Problem And Tech Stack

Time target: 0:20-0:45

Page to show:

```text
Landing page, then click Login
```

What to do:

1. On the landing page, point to the three role cards: Students, Universities, Companies.
2. Click Login.
3. Login as the university user:

```text
university@demo.com
Password123
```

Exact script:

```text
The problem I wanted to solve is that placement workflows are usually fragmented. Students apply separately, universities track placements manually, and companies shortlist candidates in a different flow.

Talent Bridge centralizes this into one platform with role-based dashboards.

The stack is React for the frontend, Node.js and Express for the backend, MongoDB with Mongoose for data storage, JWT for authentication, and chart-based analytics for placement insights. The project also has AI-ready services for assessments, interview preparation, and resume-related workflows.
```

Important note:

```text
Do not spend too long on the login page. Login should take around 10-15 seconds.
```

### Segment 3: University Dashboard

Time target: 0:45-1:20

Page to show:

```text
/dashboard/university
```

What to do:

1. After login, stay on the University Dashboard.
2. Point to the top metric cards.
3. Scroll only if needed to show Recent Placements and Upcoming Drives.

Key things visible on the page:

```text
Total Students: 8
Placed Students: 6
Placement Rate: 75%
Average Package: 8.30 LPA
Active Companies: 3
Recent placements such as Mousumi Student, Riya Sharma, Arjun Mehta
Upcoming drives from TalentCorp and CloudNova Systems
```

Exact script:

```text
I will start with the university side because this is where the placement cell gets the clearest overview.

Here the dashboard is not just static UI. It is backed by seeded MongoDB data. The placement cell can see 8 students, 6 placed students, a 75 percent placement rate, an average package of 8.30 LPA, and 3 active companies.

Below that, the dashboard shows recent placements and upcoming placement drives, so the university can quickly understand both completed outcomes and upcoming hiring activity.
```

What this segment proves:

```text
The project has real backend-driven dashboard data.
The university role has useful placement-cell metrics.
```

### Segment 4: University Students Page

Time target: 1:20-1:45

Page to show:

```text
Click Students in the left sidebar
```

What to do:

1. Click Students in the sidebar.
2. Show the table.
3. Slowly move the cursor over name, department, CGPA, and status.
4. Do not click Delete.

Key things visible:

```text
Student names
Departments
CGPA
Placement status
Filters by department and status
```

Exact script:

```text
In the Students section, the university can manage student records in one place.

The table shows student names, departments, CGPA, and placement status. The status is important because it helps the placement cell identify who is already placed and who still needs support.

There are also filters for department and status, which makes this useful when the number of students becomes large.
```

What this segment proves:

```text
The platform supports operational placement management, not only summary metrics.
```

### Segment 5: University Placements Page

Time target: 1:45-2:10

Page to show:

```text
Click Placements in the left sidebar
```

What to do:

1. Click Placements.
2. Show the top cards.
3. Show the placement table.
4. Show the department overview section if it is visible.

Key things visible:

```text
Total Placements: 6
Average Package: 8.30 LPA
Highest Package: 10.8 LPA
Companies Hiring: 3
Student, company, role, package, department, date
```

Exact script:

```text
The Placements page gives a more detailed view of actual placement records.

Here the university can see total placements, average package, highest package, and the number of companies hiring.

The table connects each student with the company, role, package, department, and placement date. This was one of the important backend parts because the same placement data affects multiple screens: dashboard numbers, student status, and analytics.
```

What this segment proves:

```text
Placement data is modeled as real records and reused across the product.
```

### Segment 6: University Analytics Page

Time target: 2:10-2:20

Page to show:

```text
Click Analytics in the left sidebar
```

What to do:

1. Click Analytics.
2. Show only the top part and charts.
3. Do not spend too much time here.

Exact script:

```text
The Analytics section turns placement data into insights such as department-wise performance, skills in demand, recruitment timeline, and year-over-year comparison.

This helps the university understand not only who got placed, but also which skills and departments are performing better.
```

What this segment proves:

```text
The project has data visualization and decision-making value.
```

### Segment 7: Company Recruiter Flow

Time target: 2:20-3:10

Page to show:

```text
Logout
Login as company@demo.com
Go to Company Dashboard
Then Candidates
Then Job Posts
```

What to do:

1. Click Logout.
2. Login as:

```text
company@demo.com
Password123
```

3. Show company dashboard.
4. Click Candidates.
5. Click Job Posts if time allows.

Key things visible:

```text
Active Jobs: 7
Applications: 126
Shortlisted: 38
Interviews: 18
Offers Accepted: 9
Average Package: 9.6 LPA
Candidate match scores such as 95%, 88%, 84%
Jobs like Frontend Developer and Full Stack Intern
```

Exact script:

```text
Now I will switch to the company side.

For recruiters, the dashboard shows the hiring pipeline: active jobs, applications, shortlisted candidates, interviews, offers accepted, and average package.

In Candidate Search, recruiters can see students with match percentages and skill tags. This makes shortlisting faster because the recruiter can compare candidates based on role relevance and skills.

The Job Posts section lets the company manage openings, applications, salary ranges, and required skills for each role.
```

What this segment proves:

```text
The company role has a recruiter workflow, not only a view-only dashboard.
```

Timing warning:

```text
If you are already at 3 minutes by this point, skip Job Posts and move to the student flow.
```

### Segment 8: Student Flow

Time target: 3:10-4:00

Page to show:

```text
Logout
Login as student@demo.com
Go to Student Dashboard
Then Jobs
Then Interview Prep
```

What to do:

1. Click Logout.
2. Login as:

```text
student@demo.com
Password123
```

3. Show student dashboard.
4. Click Jobs.
5. Click Interview Prep.

Key things visible:

```text
Welcome back, Mousumi Student
Computer Science, Year 4
CGPA 8.72
Recent applications to TalentCorp and BridgeWorks
Upcoming interviews
Job match percentages
Interview preparation tracks
Practice questions
```

Exact script:

```text
Finally, this is the student experience.

The student dashboard shows the student's profile summary, CGPA, recent applications, upcoming interviews, and skill progress.

In Jobs, the student can see opportunities with match percentages, required skills, salary range, and location. For example, the Frontend Developer role at TalentCorp shows a high match because the student has relevant frontend skills.

The Interview Preparation section gives structured tracks, upcoming mock interviews, and practice questions, so the student can prepare after applying.
```

What this segment proves:

```text
The student side completes the full placement loop from opportunity discovery to interview preparation.
```

### Segment 9: Biggest Technical Challenge

Time target: 4:00-4:40

Page to show:

```text
Stay on Student Interview Prep or quickly return to University Placements if comfortable
```

Best page for this explanation:

```text
/dashboard/university/placements
```

If switching pages takes too long, stay on the current page and speak clearly.

Exact script:

```text
The biggest technical challenge was connecting three different user journeys into one consistent system.

A student application or placement is not isolated. It affects the student dashboard, the university placement status, the company hiring pipeline, and the analytics reports.

To solve this, I structured the backend around role-based authentication and MongoDB models for users, students, companies, placements, and placement drives. Then I built API routes that aggregate the same source of truth differently for each role.

For example, the university sees placement rate and department analytics, the company sees candidate and job pipeline data, and the student sees applications, interviews, and matched opportunities.

That was the hardest part: keeping the data consistent while still giving each role a different experience.
```

What this segment proves:

```text
You understand the technical design, not only the UI.
You can explain a real engineering challenge and how you solved it.
```

### Segment 10: Closing

Time target: 4:40-4:55

Page to show:

```text
Any dashboard page
```

Exact script:

```text
Overall, Talent Bridge helped me learn how to build a full-stack, role-based product with authentication, backend data models, analytics, and user-specific dashboards.

It is not only a UI demo. It is a working placement workflow platform that shows how students, universities, and companies can work together in one system. Thank you.
```

## Full Word-For-Word Script

Use this if you want one continuous script without interruptions.

```text
Hi, I am Mousumi. The most technically challenging project I have built is Talent Bridge, a full-stack placement management platform.

It is designed to connect three sides of campus hiring: students, universities, and companies.

The problem I wanted to solve is that placement workflows are usually fragmented. Students apply separately, universities track placements manually, and companies shortlist candidates in a different flow.

Talent Bridge centralizes this into one platform with role-based dashboards.

The stack is React for the frontend, Node.js and Express for the backend, MongoDB with Mongoose for data storage, JWT for authentication, and chart-based analytics for placement insights. The project also has AI-ready services for assessments, interview preparation, and resume-related workflows.

I will start with the university side because this is where the placement cell gets the clearest overview.

Here the dashboard is not just static UI. It is backed by seeded MongoDB data. The placement cell can see 8 students, 6 placed students, a 75 percent placement rate, an average package of 8.30 LPA, and 3 active companies.

Below that, the dashboard shows recent placements and upcoming placement drives, so the university can quickly understand both completed outcomes and upcoming hiring activity.

In the Students section, the university can manage student records in one place.

The table shows student names, departments, CGPA, and placement status. The status is important because it helps the placement cell identify who is already placed and who still needs support.

There are also filters for department and status, which makes this useful when the number of students becomes large.

The Placements page gives a more detailed view of actual placement records.

Here the university can see total placements, average package, highest package, and the number of companies hiring.

The table connects each student with the company, role, package, department, and placement date. This was one of the important backend parts because the same placement data affects multiple screens: dashboard numbers, student status, and analytics.

The Analytics section turns placement data into insights such as department-wise performance, skills in demand, recruitment timeline, and year-over-year comparison.

This helps the university understand not only who got placed, but also which skills and departments are performing better.

Now I will switch to the company side.

For recruiters, the dashboard shows the hiring pipeline: active jobs, applications, shortlisted candidates, interviews, offers accepted, and average package.

In Candidate Search, recruiters can see students with match percentages and skill tags. This makes shortlisting faster because the recruiter can compare candidates based on role relevance and skills.

The Job Posts section lets the company manage openings, applications, salary ranges, and required skills for each role.

Finally, this is the student experience.

The student dashboard shows the student's profile summary, CGPA, recent applications, upcoming interviews, and skill progress.

In Jobs, the student can see opportunities with match percentages, required skills, salary range, and location. For example, the Frontend Developer role at TalentCorp shows a high match because the student has relevant frontend skills.

The Interview Preparation section gives structured tracks, upcoming mock interviews, and practice questions, so the student can prepare after applying.

The biggest technical challenge was connecting three different user journeys into one consistent system.

A student application or placement is not isolated. It affects the student dashboard, the university placement status, the company hiring pipeline, and the analytics reports.

To solve this, I structured the backend around role-based authentication and MongoDB models for users, students, companies, placements, and placement drives. Then I built API routes that aggregate the same source of truth differently for each role.

For example, the university sees placement rate and department analytics, the company sees candidate and job pipeline data, and the student sees applications, interviews, and matched opportunities.

That was the hardest part: keeping the data consistent while still giving each role a different experience.

Overall, Talent Bridge helped me learn how to build a full-stack, role-based product with authentication, backend data models, analytics, and user-specific dashboards.

It is not only a UI demo. It is a working placement workflow platform that shows how students, universities, and companies can work together in one system. Thank you.
```

## Click-By-Click Recording Runbook

Follow this exact order while recording:

```text
1. Open http://localhost:3001
2. Say introduction on the landing page.
3. Click Login.
4. Login as university@demo.com.
5. Show University Dashboard.
6. Click Students.
7. Click Placements.
8. Click Analytics.
9. Click Logout.
10. Login as company@demo.com.
11. Show Company Dashboard.
12. Click Candidates.
13. Click Job Posts if time allows.
14. Click Logout.
15. Login as student@demo.com.
16. Show Student Dashboard.
17. Click Jobs.
18. Click Interview Prep.
19. Explain the technical challenge.
20. Give closing.
```

## Shorter Version If You Are Running Out Of Time

If the recording crosses 3 minutes 45 seconds before the student flow, use this shorter path:

```text
1. University Dashboard
2. University Placements
3. Company Candidates
4. Student Jobs
5. Technical challenge
6. Closing
```

Skip these if time is tight:

```text
University Upload
Company Analytics
Company Interviews
Student Skills
Student Assessments
Settings pages
Profile pages
```

## What Not To Say

Avoid saying:

```text
This is just dummy data.
I am not sure if this works.
This page is not important.
I copied this from somewhere.
The backend is not needed.
```

Better wording:

```text
This demo uses seeded MongoDB data so the full workflow can be shown locally.
Some AI endpoints are API-key dependent, so I am focusing the live demo on the core full-stack placement workflow.
```

## How To Explain Mock Data Correctly

Use this sentence if asked about data:

```text
For the video demo, I seeded realistic demo data into MongoDB. The architecture is still full-stack: React calls the Express backend, and the backend reads from MongoDB. The mock part is only the sample users and placement records, not the overall architecture.
```

## Tech Stack Talking Points

Use these words during the tech stack section:

```text
Frontend: React, React Router, reusable dashboard components, charts
Backend: Node.js, Express.js, REST APIs
Database: MongoDB with Mongoose models
Authentication: JWT-based role authentication
Roles: student, company, university
Analytics: placement statistics, department performance, skill demand trends
AI-ready areas: assessments, interview prep, resume-related services
```

Do not over-explain every library. Keep it simple and confident.

## Contribution Talking Points

When explaining your contribution, say:

```text
My contribution was designing and connecting the main full-stack workflow: role-based login, dashboards for each role, placement and student data models, university placement analytics, recruiter candidate views, and student job and interview preparation flows.
```

If you want a slightly stronger version, say:

```text
I worked on making the product feel like one connected system instead of separate pages. The same placement data is reused across dashboards, reports, student status, and recruiter workflows.
```

## Biggest Challenge Talking Points

Use these exact points:

```text
Challenge:
Three different roles needed different dashboards, but they had to share consistent data.

Why it was difficult:
A placement record affects student status, university metrics, company hiring results, and analytics.

Solution:
Use role-based authentication, MongoDB models, and backend aggregation routes so each role gets the correct view from the same source of truth.

Result:
The university can track placement outcomes, the company can manage hiring, and the student can track applications and preparation.
```

## Final Checklist Before Submitting Video

Before sharing the Loom or Google Drive link:

```text
1. Video length is between 3 and 5 minutes.
2. Audio is clear.
3. Your face or voice introduction is present.
4. The landing page and dashboards are visible.
5. You mention the problem.
6. You mention the tech stack.
7. You mention your contribution.
8. You mention the biggest challenge and solution.
9. No API keys or private files are visible.
10. Link is publicly accessible without requesting permission.
```

## Recommended Final Video Length

Aim for:

```text
4 minutes 20 seconds to 4 minutes 45 seconds
```

This is long enough to cover all required points and short enough to stay safely under the 5 minute limit.
