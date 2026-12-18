
import * as UserRepository from "../users/user.repository";
import type {
    UpdateUserData,
    User
} from "../users/user.repository";

// GET ALL USERS
export async function getAllUsers(): Promise<User[]> {
    return UserRepository.findAll();
}

// GET USER BY ID
export async function getUserById(id: string): Promise<User> {
    const user = await UserRepository.findById(id);

    if (!user) {
        throw new Error("User not found");
    }

    return user;
}

// UPDATE USER
export async function updateUser(
    id: string,
    data: UpdateUserData
): Promise<User> {

    const existingUser = await UserRepository.findById(id);

    if (!existingUser) {
        throw new Error("User not found");
    }

    const updated = await UserRepository.update(id, data);

    if (!updated) {
        throw new Error("No user details were updated");
    }

    const updatedUser = await UserRepository.findById(id);

    if (!updatedUser) {
        throw new Error("Unable to retrieve updated user");
    }

    return updatedUser;
}

// UPDATE USER STATUS
export async function changeUserStatus(
    id: string,
    status: User["status"]
): Promise<User> {

    const existingUser = await UserRepository.findById(id);

    if (!existingUser) {
        throw new Error("User not found");
    }

    await UserRepository.updateStatus(id, status);

    const updatedUser = await UserRepository.findById(id);

    if (!updatedUser) {
        throw new Error("Unable to retrieve updated user");
    }

    return updatedUser;
}

// DEACTIVATE USER
export async function deactivateUser(id: string): Promise<boolean> {
    const existingUser = await UserRepository.findById(id);

    if (!existingUser) {
        throw new Error("User not found");
    }

    return UserRepository.deactivate(id);
}

// GET USER ROLES
export async function getUserRoles(userId: string) {
    const existingUser = await UserRepository.findById(userId);

    if (!existingUser) {
        throw new Error("User not found");
    }

    return UserRepository.findUserRoles(userId);
}

// ASSIGN ROLE
export async function assignRole(
    userId: string,
    roleId: string
): Promise<void> {

    const user = await UserRepository.findById(userId);

    if (!user) {
        throw new Error("User not found");
    }

    await UserRepository.assignRole(userId, roleId);
}

// REMOVE ROLE
export async function removeUserRole(
    userId: string,
    roleId: string
): Promise<boolean> {

    const user = await UserRepository.findById(userId);

    if (!user) {
        throw new Error("User not found");
    }

    const removed = await UserRepository.removeRole(userId, roleId);

    if (!removed) {
        throw new Error("User role not found");
    }

    return true;
}
