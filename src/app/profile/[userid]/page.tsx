import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";

export default function ProfilePage() {
  return (
    <main className="container mx-auto max-w-4xl py-8">
      <Card>
        <CardContent>
          <div className="flex flex-col items-center justify-center gap-4">
            <Avatar className="size-16">
              <AvatarFallback>RF</AvatarFallback>
              <AvatarImage src=""></AvatarImage>
            </Avatar>
            <div className="flex flex-col gap-0.5 text-center">
              <p className="font-bold">Rafi</p>
              <p>rafi@gmail.com</p>
              <p className="text-muted-foreground text-sm">Rafi Zhafran</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
