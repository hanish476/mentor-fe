import { Outlet } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f1ead7] px-4">
      <div className="w-full max-w-5xl">
        <Outlet />
      </div>
    </div>
  )
}