export type GenMBUser = { id: string; email: string; name: string; picture?: string }

declare global {
  interface Window {
    genmb: {
      auth: {
        ready: () => Promise<void>
        getUser: () => GenMBUser | null
        isAuthenticated: () => boolean
        onAuthStateChange: (callback: (user: GenMBUser | null) => void) => () => void
        signIn: () => Promise<GenMBUser | null>
        signUp: (email: string, password: string, name?: string) => Promise<{ success: boolean; data: unknown }>
        verifySignUp: (email: string, code: string) => Promise<GenMBUser | null>
        signInWithPassword: (email: string, password: string) => Promise<GenMBUser | null>
        sendMagicLink: (email: string) => Promise<{ success: boolean; data: unknown }>
        requestPasswordReset: (email: string) => Promise<void>
        confirmPasswordReset: (email: string, code: string, newPassword: string) => Promise<{ success: boolean; data: unknown }>
        signOut: () => Promise<void>
      }
      email: { send: (message: { to: string; subject: string; html?: string; text?: string }) => Promise<{ sent: boolean; id?: string }> }
      contactForm: { submit: (data: { name: string; email: string; subject?: string; message: string }) => Promise<{ success: boolean }> }
    }
  }
}
