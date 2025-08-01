import { prisma } from "@/lib/db";
import { requireAdmin } from "./require-admin";
import { error } from "console";

export async function adminGetCourses() {
    await requireAdmin();

    const data = await prisma.course.findMany({

        orderBy: {
            createdAt: "desc"
        },
        select: {
            id: true,
            title: true,
            smallDescription: true,
            desc: true,
            slug: true,
            level: true,
            status: true,
            price: true,
            filekey: true,
            duration: true,
        }
    })

    return data
}


export type AdminCourseType = Awaited<ReturnType<typeof adminGetCourses>>[0];

