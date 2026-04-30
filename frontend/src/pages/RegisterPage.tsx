import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { useRegister } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import AuthLayout from '@/components/layout/AuthLayout'
import type { RegisterRequest } from '@/types/auth'

export default function RegisterPage() {
  const registerMutation = useRegister()
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterRequest>()

  return (
    <AuthLayout>
      <Card className="w-full">
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-4xl font-bold">회원가입</CardTitle>
          <CardDescription className="text-foreground text-lg mt-2">
            새 계정을 만드세요
          </CardDescription>
        </CardHeader>
        <CardContent className="px-8 pb-8">
          <form
            onSubmit={handleSubmit((data) => registerMutation.mutate(data))}
            className="space-y-6"
          >
            <div className="space-y-2">
              <Label htmlFor="username" className="text-lg font-semibold">아이디</Label>
              <Input
                id="username"
                className="h-14 text-lg px-4"
                placeholder="아이디는 3자 이상 입력하세요"
                {...register('username', {
                  required: '아이디를 입력하세요',
                  minLength: { value: 3, message: '3자 이상 입력하세요' },
                })}
              />
              {errors.username && (
                <p className="text-base text-destructive font-medium">{errors.username.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-lg font-semibold">이메일</Label>
              <Input
                id="email"
                type="email"
                className="h-14 text-lg px-4"
                placeholder="example@email.com"
                {...register('email', {
                  required: '이메일을 입력하세요',
                  pattern: { value: /\S+@\S+\.\S+/, message: '올바른 이메일 형식이 아닙니다' },
                })}
              />
              {errors.email && (
                <p className="text-base text-destructive font-medium">{errors.email.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-lg font-semibold">비밀번호</Label>
              <Input
                id="password"
                type="password"
                className="h-14 text-lg px-4"
                placeholder="비밀번호는 8자 이상 입력하세요"
                {...register('password', {
                  required: '비밀번호를 입력하세요',
                  minLength: { value: 8, message: '8자 이상 입력하세요' },
                })}
              />
              {errors.password && (
                <p className="text-base text-destructive font-medium">{errors.password.message}</p>
              )}
            </div>
            {registerMutation.error && (
              <p className="text-base text-destructive text-center font-medium">
                회원가입에 실패했습니다. 다시 시도해주세요.
              </p>
            )}
            <Button type="submit" className="w-full h-14 text-lg font-semibold mt-2" disabled={registerMutation.isPending}>
              {registerMutation.isPending ? '처리 중…' : '회원가입'}
            </Button>
            <p className="text-base text-center text-muted-foreground pt-2">
              이미 계정이 있으신가요?{' '}
              <Link to="/login" className="text-primary underline underline-offset-4 font-semibold">
                로그인
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </AuthLayout>
  )
}
