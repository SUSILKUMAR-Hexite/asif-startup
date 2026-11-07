-- CreateTable
CREATE TABLE "PartnerEnquiry" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "reference" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'new',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "organisation" TEXT NOT NULL,
    "organisationType" TEXT NOT NULL,
    "contactPerson" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "areas" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "consentAt" DATETIME NOT NULL,
    "ipHash" TEXT,
    "notes" TEXT
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_IdeaSubmission" (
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
    "yearOfStudy" TEXT,
    "teamMembers" TEXT,
    "teamSize" TEXT,
    "sector" TEXT,
    "pitchDeckKey" TEXT,
    "pitchDeckName" TEXT,
    "consentAt" DATETIME NOT NULL,
    "ipHash" TEXT,
    "notes" TEXT
);
INSERT INTO "new_IdeaSubmission" ("consentAt", "createdAt", "email", "id", "ideaTitle", "institution", "ipHash", "mobile", "name", "notes", "pitchDeckKey", "pitchDeckName", "problem", "reference", "sector", "solution", "stage", "status", "teamSize", "updatedAt") SELECT "consentAt", "createdAt", "email", "id", "ideaTitle", "institution", "ipHash", "mobile", "name", "notes", "pitchDeckKey", "pitchDeckName", "problem", "reference", "sector", "solution", "stage", "status", "teamSize", "updatedAt" FROM "IdeaSubmission";
DROP TABLE "IdeaSubmission";
ALTER TABLE "new_IdeaSubmission" RENAME TO "IdeaSubmission";
CREATE UNIQUE INDEX "IdeaSubmission_reference_key" ON "IdeaSubmission"("reference");
CREATE INDEX "IdeaSubmission_status_createdAt_idx" ON "IdeaSubmission"("status", "createdAt");
CREATE TABLE "new_IncubationApplication" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "reference" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'new',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "startupName" TEXT NOT NULL,
    "website" TEXT,
    "sector" TEXT NOT NULL,
    "location" TEXT,
    "description" TEXT NOT NULL,
    "registration" TEXT,
    "founderName" TEXT NOT NULL,
    "founderEmail" TEXT NOT NULL,
    "founderMobile" TEXT NOT NULL,
    "founderRole" TEXT,
    "institution" TEXT,
    "coFounders" TEXT,
    "teamSize" TEXT NOT NULL,
    "stage" TEXT NOT NULL,
    "revenueStatus" TEXT,
    "traction" TEXT NOT NULL,
    "supportNeeded" TEXT NOT NULL,
    "supportDetails" TEXT,
    "pitchDeckKey" TEXT,
    "pitchDeckName" TEXT,
    "consentAt" DATETIME NOT NULL,
    "ipHash" TEXT,
    "notes" TEXT
);
INSERT INTO "new_IncubationApplication" ("coFounders", "consentAt", "createdAt", "description", "founderEmail", "founderMobile", "founderName", "founderRole", "id", "institution", "ipHash", "location", "notes", "pitchDeckKey", "pitchDeckName", "reference", "registration", "revenueStatus", "sector", "stage", "startupName", "status", "supportDetails", "supportNeeded", "teamSize", "traction", "updatedAt", "website") SELECT "coFounders", "consentAt", "createdAt", "description", "founderEmail", "founderMobile", "founderName", "founderRole", "id", "institution", "ipHash", "location", "notes", "pitchDeckKey", "pitchDeckName", "reference", "registration", "revenueStatus", "sector", "stage", "startupName", "status", "supportDetails", "supportNeeded", "teamSize", "traction", "updatedAt", "website" FROM "IncubationApplication";
DROP TABLE "IncubationApplication";
ALTER TABLE "new_IncubationApplication" RENAME TO "IncubationApplication";
CREATE UNIQUE INDEX "IncubationApplication_reference_key" ON "IncubationApplication"("reference");
CREATE INDEX "IncubationApplication_status_createdAt_idx" ON "IncubationApplication"("status", "createdAt");
CREATE TABLE "new_MentorApplication" (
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
    "experienceSummary" TEXT,
    "linkedin" TEXT NOT NULL,
    "availability" TEXT NOT NULL,
    "consentAt" DATETIME NOT NULL,
    "ipHash" TEXT,
    "notes" TEXT
);
INSERT INTO "new_MentorApplication" ("availability", "consentAt", "createdAt", "designation", "email", "experience", "experienceSummary", "expertise", "id", "ipHash", "linkedin", "mobile", "name", "notes", "organisation", "reference", "status", "updatedAt") SELECT "availability", "consentAt", "createdAt", "designation", "email", "experience", "experienceSummary", "expertise", "id", "ipHash", "linkedin", "mobile", "name", "notes", "organisation", "reference", "status", "updatedAt" FROM "MentorApplication";
DROP TABLE "MentorApplication";
ALTER TABLE "new_MentorApplication" RENAME TO "MentorApplication";
CREATE UNIQUE INDEX "MentorApplication_reference_key" ON "MentorApplication"("reference");
CREATE INDEX "MentorApplication_status_createdAt_idx" ON "MentorApplication"("status", "createdAt");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "PartnerEnquiry_reference_key" ON "PartnerEnquiry"("reference");

-- CreateIndex
CREATE INDEX "PartnerEnquiry_status_createdAt_idx" ON "PartnerEnquiry"("status", "createdAt");

