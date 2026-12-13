import { createFileRoute } from '@tanstack/react-router';
import { HouseHeart } from 'lucide-react';
import LoginForm from '@/components/forms/LoginForm';

export const Route = createFileRoute('/login/')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="flex flex-col">
      <div className="flex flex-col items-center">
        <HouseHeart color="#6D1F2E" strokeWidth={1.25} size={75} />
        <h1 className="text-primary">Create account </h1>
      </div>

      <LoginForm />
    </div>
  );
}
