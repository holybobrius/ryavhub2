-- CreateTable
CREATE TABLE `gamesaves` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(50) NOT NULL,
    `year` INTEGER NOT NULL,
    `download` VARCHAR(150) NULL,
    `size` VARCHAR(10) NOT NULL DEFAULT '0G',
    `version` VARCHAR(10) NOT NULL,
    `created_by` BIGINT NULL,

    INDEX `gamesaves_users_id_fk`(`created_by`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gamesaves_images` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `gamesave_id` INTEGER NOT NULL,
    `link` VARCHAR(50) NOT NULL,

    INDEX `gamesaves_images_gamesaves_id_fk`(`gamesave_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gamesave_awards` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `gamesave_id` INTEGER NOT NULL,
    `award_key` VARCHAR(50) NOT NULL,
    `user_id` BIGINT NOT NULL,
    `value` INTEGER NOT NULL,

    INDEX `gamesave_awards_users_id_fk`(`user_id`),
    UNIQUE INDEX `gamesave_awards_gamesave_award_uindex`(`gamesave_id`, `award_key`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gamesave_playtime` (
    `gamesave_id` INTEGER NOT NULL,
    `user_id` BIGINT NOT NULL,
    `minutes` INTEGER NOT NULL,

    INDEX `gamesave_playtime_users_id_fk`(`user_id`),
    PRIMARY KEY (`gamesave_id`, `user_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gamesave_common_stats` (
    `gamesave_id` INTEGER NOT NULL,
    `stat_key` VARCHAR(50) NOT NULL,
    `value` INTEGER NOT NULL,

    PRIMARY KEY (`gamesave_id`, `stat_key`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gauntlet_games` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(80) NOT NULL,

    UNIQUE INDEX `name`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gauntlet_games_claimed` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `user_id` BIGINT NOT NULL,
    `game_id` INTEGER NOT NULL,
    `status` ENUM('new', 'completed', 'coop', 'dropped', 'rerolled', 'waitlisted') NOT NULL DEFAULT 'new',
    `comment` TEXT NULL,

    INDEX `gauntlet_games_claimed_gauntlet_games_id_fk`(`game_id`),
    INDEX `gauntlet_games_claimed_users_id_fk`(`user_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gauntlet_games_owners` (
    `game_id` INTEGER NOT NULL,
    `owner_id` BIGINT NOT NULL,

    INDEX `gauntlet_games_owners_users_id_fk`(`owner_id`),
    PRIMARY KEY (`game_id`, `owner_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `quotes` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `quote` TEXT NOT NULL,
    `quote_by` BIGINT NULL,
    `date` DATE NULL,
    `created_by` BIGINT NULL,
    `upvotes` INTEGER NOT NULL DEFAULT 0,
    `downvotes` INTEGER NOT NULL DEFAULT 0,

    INDEX `quotes_users_id_fk`(`quote_by`),
    INDEX `quotes_users_id_fk_2`(`created_by`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `timeline` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `title` VARCHAR(150) NOT NULL,
    `location` VARCHAR(100) NULL,
    `date` DATE NOT NULL,
    `created_by` BIGINT NULL,
    `description` TEXT NULL,

    INDEX `timeline_users_id_fk`(`created_by`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `timeline_participants` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `timeline_id` INTEGER NOT NULL,
    `user_id` BIGINT NULL,

    INDEX `timeline_participants_timeline__fk`(`timeline_id`),
    INDEX `timeline_participants_users_id_fk`(`user_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `users` (
    `id` BIGINT NOT NULL,
    `email` VARCHAR(100) NOT NULL,
    `name` VARCHAR(50) NOT NULL,
    `mc_name` VARCHAR(50) NOT NULL,
    `mc_uuid` VARCHAR(50) NOT NULL,
    `gauntlet` BOOLEAN NOT NULL DEFAULT false,
    `created_utc` DATETIME(0) NULL,

    UNIQUE INDEX `users_email_uindex`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `sessions` (
    `session` VARCHAR(128) NOT NULL,
    `user_id` BIGINT NOT NULL,
    `created_at` DATETIME(0) NOT NULL,
    `valid_till` DATETIME(0) NOT NULL,

    INDEX `sessions_users_id_fk`(`user_id`),
    PRIMARY KEY (`session`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `quote_rankings` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `type` ENUM('Upvote', 'Downvote') NOT NULL,
    `quote_id` INTEGER NOT NULL,
    `created_by` BIGINT NOT NULL,

    INDEX `created_by__fk`(`created_by`),
    INDEX `quote_id__fk`(`quote_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `gamesaves` ADD CONSTRAINT `gamesaves_users__fk` FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `gamesave_awards` ADD CONSTRAINT `gamesave_awards_gamesaves_id_fk` FOREIGN KEY (`gamesave_id`) REFERENCES `gamesaves`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `gamesave_awards` ADD CONSTRAINT `gamesave_awards_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `gamesave_playtime` ADD CONSTRAINT `gamesave_playtime_gamesaves_id_fk` FOREIGN KEY (`gamesave_id`) REFERENCES `gamesaves`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `gamesave_playtime` ADD CONSTRAINT `gamesave_playtime_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `gamesave_common_stats` ADD CONSTRAINT `gamesave_common_stats_gamesaves_id_fk` FOREIGN KEY (`gamesave_id`) REFERENCES `gamesaves`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `gauntlet_games_claimed` ADD CONSTRAINT `gauntlet_games_claimed_gauntlet_games_id_fk` FOREIGN KEY (`game_id`) REFERENCES `gauntlet_games`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `gauntlet_games_claimed` ADD CONSTRAINT `gauntlet_games_claimed_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `gauntlet_games_owners` ADD CONSTRAINT `gauntlet_games_owners_gauntlet_games_id_fk` FOREIGN KEY (`game_id`) REFERENCES `gauntlet_games`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `gauntlet_games_owners` ADD CONSTRAINT `gauntlet_games_owners_users_id_fk` FOREIGN KEY (`owner_id`) REFERENCES `users`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `quotes` ADD CONSTRAINT `quotes_users_id_fk` FOREIGN KEY (`quote_by`) REFERENCES `users`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `quotes` ADD CONSTRAINT `quotes_users_id_fk_2` FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `timeline` ADD CONSTRAINT `timeline_users__fk` FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `timeline_participants` ADD CONSTRAINT `timeline_participants_timeline__fk` FOREIGN KEY (`timeline_id`) REFERENCES `timeline`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `timeline_participants` ADD CONSTRAINT `timeline_participants_users__fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `sessions` ADD CONSTRAINT `sessions_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `quote_rankings` ADD CONSTRAINT `created_by__fk` FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `quote_rankings` ADD CONSTRAINT `quote_id__fk` FOREIGN KEY (`quote_id`) REFERENCES `quotes`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;
