import { prisma } from "@/lib/db";
import { requireAdmin } from "./require-admin";
import { notFound } from "next/navigation";

export async function adminGetCourse(id:string) {
    await requireAdmin();

    const data = await prisma.course.findUnique({
        where: {
            id: id,
        },
        select : {
            id: true,
            title: true,
            desc: true,
            duration: true,
            filekey: true,
            price: true,
            level: true,
            slug: true,
            status: true,
            smallDescription:true,
            category: true,
            chapter: {
                select: {
                    id: true,
                    title: true,
                    position: true,
                    lesson: {
                        select: {
                            id: true,
                            title: true,
                            description: true,
                            thumbnailKey: true,
                            position: true,
                            videoKey: true
                        }
                    }
                }
            }

        }
    });

    if(!data) {
        return notFound();
    }

    return data
}


export type AdminCourseSingularType = Awaited<ReturnType<typeof adminGetCourse>>;