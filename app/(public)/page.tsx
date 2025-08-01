
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { authClient } from "@/lib/auth-client";
import { BookAIcon } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

interface FeaturesProps {
    title: string,
    description: string,
    icon: string,
}

const features: FeaturesProps[] = [
    {
        title: "Comprehensive Courses",
        description: 
            "Access a wide Range of carefully curated courses designed by industry",
        icon: "Book"
    },
    {
        title: "Interactive Learing",
        description: "Engage wih interactive content, quizzes, and assignments to enhance your learing experience",
        icon: "GMAEPlay" 
    },
    {
        title:'Progress Tracking',
        description:"Monitor your progress and achievements with detailed analytics and personalized dashboards",
        icon: "DONE",
    },
       {
        title:'Community Support',
        description:"Join a vibrant community of learners and instructors to collaborate and share knowledge",
        icon: "Users",
    }
]



export default function Home() {


  return (
    <>
      <section className=" relative py-20">
        <div className=" flex flex-col items-center text-center space-y-8">
          <Badge variant={"outline"}>The Future of Online Educations</Badge>
          <h1 className=" text-4xl md:text-6xl font-bold tracking-tight">
            Elevate your Learning Experience
          </h1>
          <p className=" max-w-[700px] text-muted-foreground md:text-xl">
            Discover a new way to learn with our modern , interactive learing
            management system. Access high-quality courses anytime, anywhere
          </p>

          <div className=" flex flex-col sm:flex-row gap-4 mt-8">
            <Link
              href="/courses"
              className={buttonVariants({
                size: "lg",
              })}
            >
              Explore Courses
            </Link>
            <Link
              href="/login"
              className={buttonVariants({
                size: "lg",
                variant: "outline",
              })}
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      <section className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
        {features.map((feature, index) => (
            <Card key={index} className=" hover:shadow-lg transition-shadow">
                <CardHeader>
                    <div className=" text-4xl mb-4">{feature.icon}</div>
                    <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className=" text-muted-foreground">{feature.description}</p>
                </CardContent>
            </Card>
        ))}
      </section>
    </>
  );
}
