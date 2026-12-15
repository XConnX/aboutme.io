export const profile = {
  name: 'Johnathan',
  surname: 'anak Thunderbirds',
  handle: 'XConnX',
  location: 'Kuala Lumpur, Malaysia',
  email: 'jonnythunderbirds@gmail.com',
  linkedin: 'https://www.linkedin.com/in/johnathan-thunderbirds/',
  github: 'https://github.com/XConnX',
  roles: ['Ethical Hacker', 'CTF Player', 'Secure Programmer', 'Bash & Python Scripter'],
}

export const stats = [
  { value: 'EC-Council', label: 'Certified training' },
  { value: 2, suffix: '+', label: 'CTF write-up repos' },
  { value: 9, suffix: '+', label: 'Security & coding skills' },
  { value: 3, suffix: ' yrs', label: 'IT programming diploma' },
]

export const skills = [
  { icon: 'Bug', title: 'Offensive Security', items: ['Ethical Hacking', 'Black Hat Python', 'JavaScript for Ethical Hacking', 'Capture The Flag'] },
  { icon: 'Lock', title: 'Secure Development', items: ['Secure Software Lifecycle', 'Secure Programming with Java', 'Secure Programming with C++', 'Programming'] },
  { icon: 'Terminal', title: 'Scripting & CLI', items: ['Bash Shell Scripting', 'jq', 'Python', 'Linux'] },
  { icon: 'Cpu', title: 'Systems & Support', items: ['Computer Repair', 'Technical Support', 'Hardware Setup', 'Troubleshooting'] },
]

export const marquee = ['Python', 'Bash', 'JavaScript', 'Java', 'C++', 'Linux', 'jq', 'Secure SDLC', 'CTF', 'Ethical Hacking', 'Tech Support', 'Hardware']

export const timeline = [
  {
    type: 'work', when: 'Jan 2018 — Mar 2018', title: 'Computer Technician', tag: 'Part-time',
    where: 'PC Image · Sibu, Sarawak',
    points: [
      'Performed regular upgrades to keep systems up to date',
      'Diagnosed system failures and bugs and restored functionality',
      'Set up hardware, installed and configured software and drivers',
      'Supported and trained users, and kept repair records',
    ],
  },
  {
    type: 'work', when: 'Jun 2017 — Nov 2017', title: 'Computer Technician', tag: 'Internship',
    where: 'Sibu Hospital · Sibu, Sarawak',
    points: ['Computer repair and technical support in a hospital IT environment'],
  },
  {
    type: 'edu', when: 'Jun 2014 — Jun 2017', title: 'Diploma in Programming (Information Technology)', tag: 'Education',
    where: 'Polytechnic Mukah, Sarawak',
    points: [
      'Silver award: Voting Management System final project',
      'Committee member, JTMK Innovation Day 2015',
      'Gerak Usahawan Kampus PMU and English Club job-hunting workshop',
    ],
  },
]

export const certs = [
  { issuer: 'EC-Council', title: 'Programming for Ethical Hacker', meta: 'Issued Aug 2024 · Credential ID 1866', icon: 'ShieldCheck' },
  { issuer: 'HERE Technologies', title: 'HERE Map Creator Competition', meta: 'Sep 2016 · Map data contribution', icon: 'MapPin' },
]

export const repos = [
  { name: 'dklyCTF_writeUP', desc: 'Write-ups and solutions from the dklyCTF competition.', url: 'https://github.com/XConnX/dklyCTF_writeUP' },
  { name: 'CTF-ILP-WriteUp', desc: 'Challenge walkthroughs from the ILP CTF.', url: 'https://github.com/XConnX/CTF-ILP-WriteUp' },
]
