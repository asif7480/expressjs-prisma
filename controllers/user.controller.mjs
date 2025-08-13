import prisma from "../db/db.config.mjs";
import asyncHandler from "express-async-handler";

/**
 * @desc    Get all users from the database
 * @route   GET /api/users
 * @access  Public
 */
const getAllUsers = asyncHandler(async (request, response) => {
  const users = await prisma.user.findMany();

  response.status(200).json({ users });
});

/**
 * @desc    Create a new user
 * @route   POST /api/users
 * @access  Public
 */
const createUser = asyncHandler(async (request, response) => {
  const { username, email, address } = request.body;

  if (!username || !email || !address)
    return response.status(400).json({ message: "Input all fields." });

  const findUser = await prisma.user.findUnique({ where: { email } });
  if (findUser)
    return response.status(400).json({ message: "Email already exists." });

  const newUser = await prisma.user.create({
    data: { username, email, address },
  });

  response.status(201).json({ message: "new user added.", user: newUser });
});

/**
 * @desc    Get a user by ID
 * @route   GET /api/users/:id
 * @access  Public
 */
const getUserById = asyncHandler(async (request, response) => {
  const user = await prisma.user.findFirst({
    where: { id: Number(request.params.id) },
  });
  if (!user) return response.status(404).json({ message: "User not found." });

  response.status(200).json({ user });
});

/**
 * @desc    Update an existing user
 * @route   PUT /api/users/:id
 * @access  Public
 */
const updateUser = asyncHandler(async (request, response) => {
  const userId = request.params.id;

  const { username, email, address } = request.body;

  const user = await prisma.user.findFirst({ where: { id: Number(userId) } });
  if (!user) return response.status(404).json({ message: "User not found." });

  const updatedUser = await prisma.user.update({
    where: { id: Number(userId) },
    data: { username, email, address },
  });
  response.status(200).json({
    message: "User updated successfully.",
    user: updatedUser,
  });
});


/**
 * @desc    Delete a user by ID
 * @route   DELETE /api/users/:id
 * @access  Public
 */
const deleteUser = asyncHandler(async (request, response) => {
  const userId = request.params.id;

  const user = await prisma.user.findFirst({ where: { id: Number(userId) } });
  if (!user) return response.status(404).json({ message: "User not found." });
  await prisma.user.delete({
    where: { id: Number(userId) },
  });

  response.status(200).json({
    message: "User deleted successfully.",
  });
});

export { getAllUsers, createUser, getUserById, updateUser, deleteUser };
