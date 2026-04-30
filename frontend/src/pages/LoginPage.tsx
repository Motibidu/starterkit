import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { useLogin } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import AuthLayout from '@/components/layout/AuthLayout'
import type { LoginRequest } from '@/types/auth'

export default function LoginPage() {
  const login = useLogin()
  const { register, handleSubmit, formState: { errors } } = useForm<LoginRequest>()

  return (
    <AuthLayout>
      <Card className="w-full">
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-4xl font-bold">로그인</CardTitle>
          <CardDescription className="text-foreground text-lg mt-2">
            계정에 로그인하세요
          </CardDescription>
        </CardHeader>
        <CardContent className="px-8 pb-8">
          <form onSubmit={handleSubmit((data) => login.mutate(data))} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-lg font-semibold">아이디</Label>
              <Input
                id="username"
                className="h-14 text-lg px-4"
                placeholder="아이디를 입력하세요"
                {...register('username', { required: '아이디를 입력하세요' })}
              />
              {errors.username && (
                <p className="text-base text-destructive font-medium">{errors.username.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-lg font-semibold">비밀번호</Label>
              <Input
                id="password"
                type="password"
                className="h-14 text-lg px-4"
                placeholder="비밀번호를 입력하세요"
                {...register('password', { required: '비밀번호를 입력하세요' })}
              />
              {errors.password && (
                <p className="text-base text-destructive font-medium">{errors.password.message}</p>
              )}
            </div>
            {login.error && (
              <p className="text-base text-destructive text-center font-medium">
                아이디 또는 비밀번호가 올바르지 않습니다.
              </p>
            )}
            <Button type="submit" className="w-full h-14 text-lg font-semibold mt-2" disabled={login.isPending}>
              {login.isPending ? '로그인 중…' : '로그인'}
            </Button>
            <p className="text-base text-center text-muted-foreground pt-2">
              계정이 없으신가요?{' '}
              <Link to="/register" className="text-primary underline underline-offset-4 font-semibold">
                회원가입
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </AuthLayout>
  )
}
