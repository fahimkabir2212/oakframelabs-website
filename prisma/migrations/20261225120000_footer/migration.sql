-- CreateTable
CREATE TABLE "Footer" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "heading" TEXT NOT NULL,
    "buttonLabel" TEXT NOT NULL,
    "buttonHref" TEXT NOT NULL,
    "email" TEXT,
    "groups" JSONB NOT NULL,
    "socials" JSONB NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Footer_pkey" PRIMARY KEY ("id")
);
