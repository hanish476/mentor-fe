import api from './client'
import type {
  LoginResponse,
  MentorCreateResponse,
  MentorListItem,
  MentorNameItem,
  MenteeListItem,
  MenteeDetail,
  MenteeUpdateInput,
  MenteeUploadResult,
  MenteeCreateInput,
  MenteeCreateResponse,
  IssuedCredential,
} from '../types/api'

export async function login(username: string, password: string) {
  const { data } = await api.post<LoginResponse>('/auth/login', {
    username,
    password,
  })
  return data
}

export async function logout() {
  await api.post('/auth/logout')
}

export async function createMentor(username: string) {
  const { data } = await api.post<MentorCreateResponse>('/admin/mentors', {
    username,
  })
  return data
}

export async function uploadMentees(file: File) {
  const form = new FormData()
  form.append('file', file)

  const { data } = await api.post<MenteeUploadResult>('/admin/mentees/upload', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })

  return data
}

export async function createMentee(payload: MenteeCreateInput) {
  const { data } = await api.post<MenteeCreateResponse>('/admin/mentees', payload)
  return data
}

export async function fetchMentors() {
  const { data } = await api.get<MentorListItem[]>('/admin/mentors')
  return data
}

export async function fetchMentorNames() {
  const { data } = await api.get<MentorNameItem[]>('/admin/mentors/names')
  return data
}

export async function fetchCredentials(role?: 'MENTOR' | 'MENTEE' | 'ALL') {
  const { data } = await api.get<IssuedCredential[]>('/admin/credentials', {
    params: { role },
  })
  return data
}

export async function fetchMentees(params?: {
  search?: string
  className?: string
}) {
  const { data } = await api.get<MenteeListItem[]>('/admin/mentees', {
    params: {
      search: params?.search,
      class: params?.className,
    },
  })
  return data
}

export async function fetchMentee(id: string) {
  const { data } = await api.get<MenteeDetail>(`/admin/mentees/${id}`)
  return data
}

export async function updateMentee(id: string, payload: MenteeUpdateInput) {
  const { data } = await api.put<MenteeDetail>(`/admin/mentees/${id}`, payload)
  return data
}
