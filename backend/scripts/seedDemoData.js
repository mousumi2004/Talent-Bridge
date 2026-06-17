require('dotenv').config();

const mongoose = require('mongoose');
const User = require('../src/models/User');
const Student = require('../src/models/Student');
const Company = require('../src/models/Company');
const University = require('../src/models/University');
const Placement = require('../src/models/Placement');
const PlacementDrive = require('../src/models/PlacementDrive');

const password = 'Password123';

async function upsertUser({ name, email, role }) {
  let user = await User.findOne({ email });
  if (!user) {
    user = await User.create({ name, email, password, role });
  }
  return user;
}

async function main() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is required to seed demo data.');
  }

  await mongoose.connect(process.env.MONGODB_URI);

  const studentUser = await upsertUser({
    name: 'Mousumi Student',
    email: 'student@demo.com',
    role: 'student'
  });
  const companyUser = await upsertUser({
    name: 'TalentCorp Recruiter',
    email: 'company@demo.com',
    role: 'company'
  });
  const universityUser = await upsertUser({
    name: 'Placement Cell Demo',
    email: 'university@demo.com',
    role: 'university'
  });

  const demoEmails = [
    'student@demo.com',
    'riya@demo.com',
    'arjun@demo.com',
    'neha@demo.com',
    'aditya@demo.com',
    'sara@demo.com',
    'pranav@demo.com',
    'isha@demo.com'
  ];

  await Placement.deleteMany({});
  await PlacementDrive.deleteMany({});
  await Student.deleteMany({ email: { $in: demoEmails } });
  await Company.deleteMany({ name: { $in: ['TalentCorp', 'BridgeWorks', 'CloudNova Systems'] } });
  await University.deleteMany({ userId: universityUser._id });

  const students = await Student.insertMany([
    {
      userId: studentUser._id,
      name: 'Mousumi Student',
      email: 'student@demo.com',
      department: 'Computer Science',
      rollNumber: 'TB-CS-101',
      year: 4,
      cgpa: 8.72,
      skills: ['React', 'Node.js', 'MongoDB'],
      applications: [
        { companyName: 'TalentCorp', position: 'Frontend Developer', status: 'under_review', appliedDate: new Date('2026-06-02') },
        { companyName: 'BridgeWorks', position: 'Full Stack Intern', status: 'selected', appliedDate: new Date('2026-06-05') }
      ],
      interviews: [
        { companyName: 'TalentCorp', position: 'Frontend Developer', date: new Date('2026-06-21'), status: 'scheduled' },
        { companyName: 'BridgeWorks', position: 'Full Stack Intern', date: new Date('2026-06-25'), status: 'scheduled' }
      ]
    },
    {
      userId: new mongoose.Types.ObjectId(),
      name: 'Riya Sharma',
      email: 'riya@demo.com',
      department: 'Information Technology',
      rollNumber: 'TB-IT-044',
      year: 4,
      cgpa: 8.95,
      skills: ['React', 'TypeScript', 'SQL']
    },
    {
      userId: new mongoose.Types.ObjectId(),
      name: 'Arjun Mehta',
      email: 'arjun@demo.com',
      department: 'Computer Science',
      rollNumber: 'TB-CS-067',
      year: 4,
      cgpa: 8.4,
      skills: ['Python', 'Machine Learning', 'FastAPI']
    },
    {
      userId: new mongoose.Types.ObjectId(),
      name: 'Neha Verma',
      email: 'neha@demo.com',
      department: 'Electronics',
      rollNumber: 'TB-EC-018',
      year: 4,
      cgpa: 8.1,
      skills: ['Java', 'Spring Boot', 'SQL']
    },
    {
      userId: new mongoose.Types.ObjectId(),
      name: 'Aditya Rao',
      email: 'aditya@demo.com',
      department: 'Computer Science',
      rollNumber: 'TB-CS-083',
      year: 3,
      cgpa: 7.9,
      skills: ['Python', 'Data Analysis', 'Power BI']
    },
    {
      userId: new mongoose.Types.ObjectId(),
      name: 'Sara Khan',
      email: 'sara@demo.com',
      department: 'Information Technology',
      rollNumber: 'TB-IT-052',
      year: 4,
      cgpa: 8.55,
      skills: ['React', 'JavaScript', 'UI Design']
    },
    {
      userId: new mongoose.Types.ObjectId(),
      name: 'Pranav Nair',
      email: 'pranav@demo.com',
      department: 'Mechanical',
      rollNumber: 'TB-ME-026',
      year: 4,
      cgpa: 7.45,
      skills: ['AutoCAD', 'Operations', 'Excel']
    },
    {
      userId: new mongoose.Types.ObjectId(),
      name: 'Isha Das',
      email: 'isha@demo.com',
      department: 'Computer Science',
      rollNumber: 'TB-CS-092',
      year: 3,
      cgpa: 8.05,
      skills: ['JavaScript', 'React', 'Git']
    }
  ]);

  const companies = await Company.insertMany([
    {
      userId: companyUser._id,
      name: 'TalentCorp',
      industry: 'Software Services',
      size: '250-500',
      location: 'Bengaluru',
      status: 'active',
      jobListings: [
        {
          title: 'Full Stack Developer',
          description: 'Build recruitment dashboards and APIs',
          requirements: ['React', 'Node.js', 'MongoDB'],
          skills: ['React', 'Express', 'MongoDB'],
          status: 'active'
        }
      ]
    },
    {
      name: 'BridgeWorks',
      industry: 'HR Technology',
      size: '100-250',
      location: 'Hyderabad',
      status: 'active'
    },
    {
      name: 'CloudNova Systems',
      industry: 'Cloud Infrastructure',
      size: '500-1000',
      location: 'Pune',
      status: 'active'
    }
  ]);

  const university = await University.create({
    userId: universityUser._id,
    location: 'Kolkata',
    website: 'https://demo-university.example',
    students: students.map(student => student._id),
    stats: { totalStudents: students.length, placementRate: 75 }
  });

  await Placement.insertMany([
    {
      student: students[0]._id,
      company: companies[1]._id,
      role: 'Full Stack Intern',
      package: 8.5,
      requiredSkills: ['React', 'Node.js', 'MongoDB'],
      date: new Date('2026-06-06')
    },
    {
      student: students[1]._id,
      company: companies[0]._id,
      role: 'Frontend Developer',
      package: 9.2,
      requiredSkills: ['React', 'TypeScript', 'CSS'],
      date: new Date('2026-06-08')
    },
    {
      student: students[2]._id,
      company: companies[2]._id,
      role: 'ML Engineer Intern',
      package: 10.8,
      requiredSkills: ['Python', 'Machine Learning', 'FastAPI'],
      date: new Date('2026-06-11')
    },
    {
      student: students[5]._id,
      company: companies[1]._id,
      role: 'UI Developer',
      package: 7.8,
      requiredSkills: ['React', 'JavaScript', 'UI Design'],
      date: new Date('2026-06-13')
    },
    {
      student: students[3]._id,
      company: companies[0]._id,
      role: 'QA Analyst',
      package: 6.5,
      requiredSkills: ['Java', 'SQL', 'Testing'],
      date: new Date('2025-06-10')
    },
    {
      student: students[4]._id,
      company: companies[2]._id,
      role: 'Data Analyst',
      package: 7.0,
      requiredSkills: ['Python', 'Data Analysis', 'Power BI'],
      date: new Date('2025-07-14')
    }
  ]);

  await PlacementDrive.insertMany([
    {
      university: university._id,
      company: companies[0]._id,
      driveDate: new Date('2026-06-28'),
      positions: [
        { role: 'React Developer', package: 8.5, openings: 4, description: 'Frontend hiring drive' },
        { role: 'Backend Developer', package: 9.0, openings: 3, description: 'API and database hiring drive' }
      ],
      eligibilityCriteria: {
        minimumCGPA: 7.0,
        allowedDepartments: ['Computer Science', 'Information Technology'],
        allowedBatches: ['2026']
      },
      registeredStudents: [students[0]._id, students[1]._id, students[5]._id, students[7]._id],
      status: 'Scheduled'
    },
    {
      university: university._id,
      company: companies[2]._id,
      driveDate: new Date('2026-07-08'),
      positions: [
        { role: 'Cloud Associate', package: 10.5, openings: 5, description: 'Cloud operations and automation' }
      ],
      eligibilityCriteria: {
        minimumCGPA: 7.5,
        allowedDepartments: ['Computer Science', 'Information Technology', 'Electronics'],
        allowedBatches: ['2026']
      },
      registeredStudents: [students[2]._id, students[4]._id, students[7]._id],
      status: 'Scheduled'
    }
  ]);

  console.log(JSON.stringify({
    seeded: true,
    loginAccounts: [
      { role: 'student', email: 'student@demo.com', password },
      { role: 'company', email: 'company@demo.com', password },
      { role: 'university', email: 'university@demo.com', password }
    ],
    counts: {
      students: students.length,
      companies: companies.length,
      placements: 6,
      placementDrives: 2
    }
  }, null, 2));

  await mongoose.disconnect();
}

main().catch(async error => {
  console.error(error);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
