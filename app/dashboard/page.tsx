import KanbanBoard from "@/components/kanban-board";
import { getSession } from "@/lib/auth/auth"
import connectDB from "@/lib/db";
import { Board } from "@/lib/models";
import Image from "next/image";
import { redirect } from "next/navigation";
import { Suspense } from "react";

async function getBoard(userId: string) {
  "use cache";

  await connectDB();

  const boardDoc = await Board.findOne({
    userId: userId,
    name: "Job Hunt",
  }).populate({
    path: "columns",
    populate: {
      path: "jobApplications",
    },
  });

  if (!boardDoc) return null;
  const board = JSON.parse(JSON.stringify(boardDoc));

  return board;
}

async function DashboardPage() {
  const session = await getSession();
  const board = await getBoard(session?.user.id ?? "");

  if (!session?.user) {
    redirect("/sign-in");
  }

  return(
    <div className="min-h-screen bg-white">
      <div className="container mx-auto p-6">
        <div className="mb-6">
          <div className="md:flex">
            <h1 className="text-3xl font-semibold text-black">
              Welcome Back, {session.user.name}!
            </h1>
            <span className="ml-3"><Image src="/Waving-Hand.svg" alt="Organize Applications" width={35} height={30}/></span>
          </div>
          <p className="text-gray-600">Track your job applications</p>
        </div>
        <KanbanBoard board={board} userId={session.user.id}/>
      </div>
    </div>
  );
}

export default async function Dashboard(){
  return(
    <Suspense fallback={<p>Loading...</p>}>
      <DashboardPage/>
    </Suspense>
  );  
}