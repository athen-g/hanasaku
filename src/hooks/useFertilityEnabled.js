// src/hooks/useFertilityEnabled.js
// Custom hook wrapping fertility tracking state from profile
// Use this to conditionally render all fertility-specific UI

import { useAuth } from '@/context/AuthContext'

export function useFertilityEnabled() {
  const { profile } = useAuth()
  return profile?.fertility_tracking_enabled ?? true
}

export default useFertilityEnabled
