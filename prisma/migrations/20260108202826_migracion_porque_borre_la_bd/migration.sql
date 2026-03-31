/*
  Warnings:

  - Added the required column `updatedAt` to the `Tarea` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `tarea` ADD COLUMN `updatedAt` DATETIME(3) NOT NULL,
    MODIFY `categoria` VARCHAR(191) NOT NULL DEFAULT 'Personal';
