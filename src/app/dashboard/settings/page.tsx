
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  return (
    <div className="flex h-full flex-col">
        <header className="border-b p-4">
            <h1 className="text-2xl font-bold">Settings</h1>
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
             <div className="space-y-6">
                <Card>
                    <CardHeader>
                    <CardTitle>Account</CardTitle>
                    <CardDescription>
                        Manage your account settings.
                    </CardDescription>
                    </CardHeader>
                    <CardContent>
                    <p>
                        This is where you would manage your account settings, such as
                        changing your password or updating your email address.
                    </p>
                    </CardContent>
                </Card>
            </div>
        </main>
    </div>
  );
}
