import { AppDataSource } from "../../config/postgres/postgres.config";
import { Idea } from "../../modules/idea/idea.entity";

const seedData = async () => {
  try {
    await AppDataSource.initialize();

    const ideaRepository = AppDataSource.getRepository(Idea);

    const ideas = [
      {
        title: "Dark Theme",
        description:
          "Add dark mode theme option for better user experience in low-light environments",
        votesCount: 7,
      },
      {
        title: "Mobile Application",
        description:
          "Develop native mobile applications for iOS and Android platforms",
        votesCount: 3,
      },
      {
        title: "Telegram Integration",
        description:
          "Implement Telegram bot for notifications and quick actions",
        votesCount: 5,
      },
      {
        title: "Data Export",
        description:
          "Add functionality to export data in CSV, Excel and PDF formats",
        votesCount: 8,
      },
      {
        title: "Developer API",
        description:
          "Create public REST API for third-party integrations and custom applications",
        votesCount: 6,
      },
      {
        title: "Email Notifications",
        description:
          "Implement comprehensive email notification system for important events",
        votesCount: 2,
      },
      {
        title: "Two-Factor Authentication",
        description:
          "Add 2FA support using authenticator apps for enhanced security",
        votesCount: 9,
      },
      {
        title: "Website Widgets",
        description:
          "Create embeddable widgets for integration with external websites",
        votesCount: 4,
      },
      {
        title: "Advanced Analytics",
        description:
          "Implement detailed analytics dashboard with custom reports",
        votesCount: 1,
      },
      {
        title: "Slack Integration",
        description: "Add Slack app for team collaboration and notifications",
        votesCount: 5,
      },
      {
        title: "Custom Fields",
        description:
          "Allow users to create custom fields for flexible data management",
        votesCount: 0,
      },
      {
        title: "Workflow Automation",
        description:
          "Build visual workflow builder for automating business processes",
        votesCount: 10,
      },
      {
        title: "Real-time Collaboration",
        description: "Implement real-time collaborative editing features",
        votesCount: 3,
      },
      {
        title: "Advanced Search",
        description:
          "Add powerful search with filters, tags and full-text search capabilities",
        votesCount: 7,
      },
      {
        title: "User Roles & Permissions",
        description: "Implement granular role-based access control system",
        votesCount: 4,
      },
    ];

    await ideaRepository.save(ideas);
    console.log(`Successfully seeded ${ideas.length} ideas`);

    const savedIdeas = await ideaRepository.find();
    console.log("Added ideas:");
    savedIdeas.forEach((idea) => {
      console.log(`   - ${idea.title}`);
    });

    await AppDataSource.destroy();
    console.log("Database seeding completed successfully");
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedData();
