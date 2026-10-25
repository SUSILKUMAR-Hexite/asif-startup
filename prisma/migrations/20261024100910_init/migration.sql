-- CreateTable
CREATE TABLE "IdeaSubmission" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "reference" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'new',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "mobile" TEXT NOT NULL,
    "institution" TEXT NOT NULL,
    "ideaTitle" TEXT NOT NULL,
    "problem" TEXT NOT NULL,
    "solution" TEXT NOT NULL,
    "stage" TEXT NOT NULL,
    "teamSize" TEXT NOT NULL,
    "sector" TEXT NOT NULL,
    "pitchDeckKey" TEXT,
    "pitchDeckName" TEXT,
    "consentAt" DATETIME NOT NULL,
    "ipHash" TEXT,
    "notes" TEXT
);

-- CreateTable
CREATE TABLE "IncubationApplication" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "reference" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'new',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "startupName" TEXT NOT NULL,
    "website" TEXT,
    "sector" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "registration" TEXT NOT NULL,
    "founderName" TEXT NOT NULL,
    "founderEmail" TEXT NOT NULL,
    "founderMobile" TEXT NOT NULL,
    "founderRole" TEXT NOT NULL,
    "institution" TEXT,
    "coFounders" TEXT,
    "teamSize" TEXT NOT NULL,
    "stage" TEXT NOT NULL,
    "revenueStatus" TEXT NOT NULL,
    "traction" TEXT NOT NULL,
    "supportNeeded" TEXT NOT NULL,
    "supportDetails" TEXT,
    "pitchDeckKey" TEXT NOT NULL,
    "pitchDeckName" TEXT NOT NULL,
    "consentAt" DATETIME NOT NULL,
    "ipHash" TEXT,
    "notes" TEXT
);

-- CreateTable
CREATE TABLE "MentorApplication" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "reference" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'new',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "mobile" TEXT,
    "organisation" TEXT NOT NULL,
    "designation" TEXT NOT NULL,
    "expertise" TEXT NOT NULL,
    "experience" TEXT NOT NULL,
    "experienceSummary" TEXT NOT NULL,
    "linkedin" TEXT NOT NULL,
    "availability" TEXT NOT NULL,
    "consentAt" DATETIME NOT NULL,
    "ipHash" TEXT,
    "notes" TEXT
);

-- CreateTable
CREATE TABLE "EventRegistration" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "reference" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'new',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "event" TEXT NOT NULL,
    "eventTitle" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "mobile" TEXT NOT NULL,
    "institution" TEXT NOT NULL,
    "consentAt" DATETIME NOT NULL,
    "ipHash" TEXT,
    "notes" TEXT
);

-- CreateTable
CREATE TABLE "ContactEnquiry" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "reference" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'new',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "mobile" TEXT NOT NULL,
    "iAmA" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "consentAt" DATETIME NOT NULL,
    "ipHash" TEXT,
    "notes" TEXT
);

-- CreateTable
CREATE TABLE "NewsletterSubscriber" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "reference" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'subscribed',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "email" TEXT NOT NULL,
    "consentAt" DATETIME NOT NULL,
    "unsubscribedAt" DATETIME,
    "ipHash" TEXT
);

-- CreateIndex
CREATE UNIQUE INDEX "IdeaSubmission_reference_key" ON "IdeaSubmission"("reference");

-- CreateIndex
CREATE INDEX "IdeaSubmission_status_createdAt_idx" ON "IdeaSubmission"("status", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "IncubationApplication_reference_key" ON "IncubationApplication"("reference");

-- CreateIndex
CREATE INDEX "IncubationApplication_status_createdAt_idx" ON "IncubationApplication"("status", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "MentorApplication_reference_key" ON "MentorApplication"("reference");

-- CreateIndex
CREATE INDEX "MentorApplication_status_createdAt_idx" ON "MentorApplication"("status", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "EventRegistration_reference_key" ON "EventRegistration"("reference");

-- CreateIndex
CREATE INDEX "EventRegistration_event_createdAt_idx" ON "EventRegistration"("event", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "EventRegistration_event_email_key" ON "EventRegistration"("event", "email");

-- CreateIndex
CREATE UNIQUE INDEX "ContactEnquiry_reference_key" ON "ContactEnquiry"("reference");

-- CreateIndex
CREATE INDEX "ContactEnquiry_status_createdAt_idx" ON "ContactEnquiry"("status", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "NewsletterSubscriber_reference_key" ON "NewsletterSubscriber"("reference");

-- CreateIndex
CREATE UNIQUE INDEX "NewsletterSubscriber_email_key" ON "NewsletterSubscriber"("email");
