import { prisma } from "@/lib/prisma"; 
import { currentUser } from "@clerk/nextjs/server";

const layout = async ({ children }: { children: React.ReactNode }) => {
  const user = await currentUser();

  // If a user is signed in, ensure they exist in our database.
  // If not signed in, still render the public home page (don't return null).

  if (user) {
    const loggedInUser = await prisma.user.findUnique({
      where: { clerkUserId: user.id },
    });

    if (!loggedInUser) {
      await prisma.user.create({
        data: {
          name: user.fullName as string,
          clerkUserId: user.id,
          email: user.emailAddresses[0].emailAddress,
          imageUrl: user.imageUrl,
        },
      });
    }
  }

  return <div>{children}</div>;
};
export default layout;
