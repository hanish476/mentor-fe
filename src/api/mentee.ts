import api from './client'
import type {
  MenteeProfile,
  MenteeProfileUpdateInput,
  MenteeSelection,
  MentorListItem,
  MentorNameItem,
} from '../types/api'

export async function fetchMenteeProfile() {
  const { data } = await api.get<MenteeProfile>('/mentee/me')
  return data
}

export async function updateMenteeProfile(payload: MenteeProfileUpdateInput) {
  const { data } = await api.patch<MenteeProfile>('/mentee/me', payload)
  return data
}

export async function fetchMenteeSelections() {
  const { data } = await api.get<MenteeSelection[]>('/mentee/selections')
  return data
}

export async function createMenteeSelection(payload: {
  mentorId: number
  reason: string
  priority: number
}) {
  const { data } = await api.post<MenteeSelection>('/mentee/selections', payload)
  return data
}

export async function saveMenteeSelections(payload: {
  selections: Array<{ mentorId: number; reason: string; priority: number }>
}) {
  const { data } = await api.post<MenteeSelection[]>(
    '/mentee/selections/bulk',
    payload,
  )
  return data
}

export async function fetchMentorsForSelection() {
  const { data } = await api.get<MentorListItem[]>('/mentors')
  console.log('Fetched mentors for selection:', data)
  return data
}

export async function fetchMentorNamesForSelection() {
  const { data } = await api.get<MentorNameItem[]>('/mentors/names')
  return data
}
