import api from './client'
import type {
  MentorProfile,
  MentorProfileUpdateInput,
  MentorRequest,
  MentorMentee,
} from '../types/api'

export async function fetchMentorProfile() {
  const { data } = await api.get<MentorProfile>('/mentor/me')
  return data
}

export async function updateMentorProfile(payload: MentorProfileUpdateInput) {
  const { data } = await api.patch<MentorProfile>('/mentor/me', payload)
  return data
}

export async function fetchMentorRequests() {
  const { data } = await api.get<MentorRequest[]>('/mentor/requests')
  return data
}

export async function decideMentorRequest(id: number, status: 'ACCEPTED' | 'REJECTED') {
  const { data } = await api.patch<MentorRequest>(`/mentor/requests/${id}/decision`, {
    status,
  })
  return data
}

export async function fetchMentorMentees() {
  const { data } = await api.get<MentorMentee[]>('/mentor/mentees')
  return data
}
