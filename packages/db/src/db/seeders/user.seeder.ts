import { or, eq } from "drizzle-orm";
import { db } from "../client.drizzle";
import { accountTable, roleTable, userTable } from "../schema";

export async function seedUsers() {
  console.log('🌱 Seeding users...');

  // Create system users
  const users = [
    {
      email: 'root@system.local',
      password: '$2a$12$wRhTkN3fPp9Bcohi86z4wupXGttuPJzOQ9Tzy5Hhmy5McSps26E/K', // Change this!
      role_id: 1,
      account_status: "active" as "active"
    },
    {
      email: 'akanim@lgseta.org.za',
      password: '$2a$12$wRhTkN3fPp9Bcohi86z4wupXGttuPJzOQ9Tzy5Hhmy5McSps26E/K', // Change this!
      role_id: 3,
      account_status: "active" as "active"
    },
    {
      email: 'tony@athlonlabs.com',
      password: '$2a$12$wRhTkN3fPp9Bcohi86z4wupXGttuPJzOQ9Tzy5Hhmy5McSps26E/K', // Change this!
      role_id: 2,
      account_status: "active" as "active"
    },
    {
      email: 'jane@doe.com',
      password: '$2a$12$wRhTkN3fPp9Bcohi86z4wupXGttuPJzOQ9Tzy5Hhmy5McSps26E/K', // Change this!
      role_id: 3,
      account_status: "active" as "active"
    },
    {
      email: 'john@doe.com',
      password: '$2a$12$wRhTkN3fPp9Bcohi86z4wupXGttuPJzOQ9Tzy5Hhmy5McSps26E/K', // Change this!
      role_id: 2,
      account_status: "active" as "active"
    },
  ];

  // Insert users (skip if already exist)
  for (const user of users) {
    const existingUser = await db.select()
      .from(userTable)
      .where(eq(userTable.email, user.email))
      .limit(1);

    if (existingUser.length === 0) {
      await db.insert(userTable).values(user);
      console.log(`✅ User '${user.email}' created`);
    } else {
      console.log(`⚠️  User '${user.email}' already exists, skipping`);
    }
  }
};

export async function seedAccounts() {
  console.log('🌱 Seeding accounts...');

  const account = [
    {
      user_id: 1,
      first_name: "System",
      last_name: "Administrator",
      profile_image: null,
      contact_number: null,
    },
    {
      user_id: 2,
      first_name: "Akani",
      last_name: "Mashimbye",
      profile_image: null,
      contact_number: "0123456789",
    },
    {
      user_id: 3,
      first_name: "Tony",
      last_name: "Ngomana",
      profile_image: null,
      contact_number: "0123456789",
    },
    {
      user_id: 4,
      first_name: "Jane",
      last_name: "Doe",
      profile_image: null,
      contact_number: "0123456789",
    },
    {
      user_id: 5,
      first_name: "John",
      last_name: "Doe",
      profile_image: null,
      contact_number: "0123456789",
    },
  ];

  // Insert accounts (skip if already exist)
  for (const acc of account) {
    const existingAccount = await db.select()
      .from(accountTable)
      .where(eq(accountTable.user_id, acc.user_id))
      .limit(1);

    if (existingAccount.length === 0) {
      await db.insert(accountTable).values(acc);
      console.log(`✅ Account for user ID '${acc.user_id}' created`);
    } else {
      console.log(`⚠️  Account for user ID '${acc.user_id}' already exists, skipping`);
    }
  }
}