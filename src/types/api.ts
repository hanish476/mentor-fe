export type LoginResponse = {
  user: {
    id: number
    username: string
    role: 'ADMIN' | 'MENTOR' | 'MENTEE'
  }
}

export type MentorCreateResponse = {
  userId: number
  username: string
  role: 'MENTOR'
  password: string
}

export type MentorProfile = {
  id: number
  userId: number
  username: string
  role: 'MENTOR'
  status: 'ACTIVE' | 'INACTIVE'
  createdAt: string
  name: string | null
  bio: string | null
  skills: string | null
  interests: string | null
  experience: string | null
  availability: string | null
}

export type MentorProfileUpdateInput = {
  username?: string
  currentPassword?: string
  newPassword?: string
  name?: string | null
  bio?: string | null
  skills?: string | null
  interests?: string | null
  experience?: string | null
  availability?: string | null
}

export type MentorRequest = {
  id: number
  menteeId: number
  menteeName: string
  menteeUsername: string
  admissionNo: string
  class: string
  interests: string | null
  goals: string | null
  skills: string | null
  reason: string
  priority: number
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED'
  createdAt: string
  menteeMentorId: number | null
}

export type MentorMentee = {
  id: number
  userId: number
  admissionNo: string
  name: string
  class: string
  interests: string | null
  goals: string | null
  skills: string | null
  username: string
  status: 'ACTIVE' | 'INACTIVE'
  createdAt: string
}

export type MentorListItem = {
  id: number
  userId: number
  username: string
  status: 'ACTIVE' | 'INACTIVE'
  createdAt: string
  name: string | null
  bio: string | null
  skills: string | null
  interests: string | null
  experience: string | null
  availability: string | null
}

export type MentorNameItem = {
  id: number
  name: string
}

export type IssuedCredential = {
  id: number
  userId: number
  role: 'MENTOR' | 'MENTEE'
  username: string
  password: string
  admissionNo?: string | null
  name?: string | null
  class?: string | null
  createdAt: string
}

export type MenteeListItem = {
  id: number
  admissionNo: string
  name: string
  class: string
  username: string
}

export type MenteeCreateInput = {
  admissionNo: string
  name: string
  class: string
}

export type MenteeCreateResponse = {
  admissionNo: string
  name: string
  class: string
  username: string
  password: string
}

export type MenteeDetail = MenteeListItem & {
  status?: string
}

export type MenteeProfile = {
  id: number
  userId: number
  username: string
  role: 'MENTEE'
  status: 'ACTIVE' | 'INACTIVE'
  createdAt: string
  admissionNo: string
  name: string
  class: string
  interests: string | null
  goals: string | null
  skills: string | null
}

export type MenteeProfileUpdateInput = {
  username?: string
  currentPassword?: string
  newPassword?: string
  admissionNo?: string
  name?: string
  class?: string
  interests?: string | null
  goals?: string | null
  skills?: string | null
}

export type MenteeSelection = {
  id: number
  mentorId: number
  mentorName: string | null
  mentorUsername: string
  reason: string
  priority: number
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED'
  createdAt: string
}

export type MentorListItem = {
  id: number
  name: string | null
  username: string
  status: 'ACTIVE' | 'INACTIVE'
  skills: string | null
  interests: string | null
  experience: string | null
  availability: string | null
}
export type MenteeUpdateInput = {
  admissionNo: string
  name: string
  class: string
}

export type MenteeUploadResult = {
  created: Array<{
    admissionNo: string
    name: string
    class: string
    username: string
    password: string
  }>
  errors: Array<{ row: number; reason: string }>
}
