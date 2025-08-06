import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "../components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "../components/ui/avatar";
import { Button } from "../components/ui/button";

interface DoctorCardProps {
  name: string;
  specialty: string;
  imageUrl?: string;
}

export function DoctorCard({ name, specialty, imageUrl }: DoctorCardProps) {
  return (
    <Card className="w-80 shadow-md">
      <CardHeader className="flex flex-col items-center">
        <Avatar className="w-20 h-20 mb-2">
          {imageUrl ? (
            <AvatarImage src={imageUrl} alt={name} />
          ) : (
            <AvatarFallback>{name[0]}</AvatarFallback>
          )}
        </Avatar>
        <CardTitle>{name}</CardTitle>
        <CardDescription>{specialty}</CardDescription>
      </CardHeader>
      <CardContent>
        {/* Add more doctor info here if needed */}
      </CardContent>
      <CardFooter className="flex justify-center">
                <Button className="bg-primary text-white font-bold text-lg">Book Appointment</Button>
      </CardFooter >
    </Card>
  );
}