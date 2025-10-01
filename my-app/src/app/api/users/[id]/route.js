import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// Eliminar usuario por id
// export async function DELETE(request, { params }) {
//     const { id } = params;
export async function DELETE(request, context) {
    const { id } = context.params;
    try {
        await prisma.user.delete({
            where: { id },
        });
        return NextResponse.json({ message: "Usuario eliminado exitosamente" });
    } catch (error) {
        if (error.code === 'P2025') {
            return NextResponse.json({ error: "Usuario no encontrado" }, { status: 404 });
        }
        console.error("Error deleting user:", error);
        return NextResponse.json({ error: "Failed to delete user" }, { status: 500 });
    }
}

// Actualizar usuario por id
export async function PUT(request, { params }) {
    const { id } = params;
    try {
        const body = await request.json();
        const { name, email } = body;
        const updatedUser = await prisma.user.update({
            where: { id },
            data: {
                name,
                email,
            },
        });
        return NextResponse.json(updatedUser);
    } catch (error) {
        console.error("Error updating user:", error);
        return NextResponse.json({ error: "Failed to update user" }, { status: 500 });
    }
}