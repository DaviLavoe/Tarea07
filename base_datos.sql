
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";
SET NAMES utf8mb4;

DROP TABLE IF EXISTS `clientes`;
DROP TABLE IF EXISTS `usuarios`;

CREATE TABLE `usuarios` (
  `id`        INT            NOT NULL AUTO_INCREMENT,
  `email`     VARCHAR(191)   NOT NULL,
  `password`  VARCHAR(255)   NOT NULL,
  `rol`       VARCHAR(50)    NOT NULL DEFAULT 'usuario',
  `createdAt` DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_usuarios_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `clientes` (
  `id`         INT            NOT NULL AUTO_INCREMENT,
  `name`       VARCHAR(255)   NOT NULL,
  `email`      VARCHAR(191)   NOT NULL,
  `phone`      VARCHAR(50)                DEFAULT NULL,
  `company`    VARCHAR(255)               DEFAULT NULL,
  `status`     VARCHAR(50)    NOT NULL    DEFAULT 'active',
  `usuarioId`  INT                        DEFAULT NULL,
  `deletedAt`  DATETIME                   DEFAULT NULL,
  `createdAt`  DATETIME       NOT NULL    DEFAULT CURRENT_TIMESTAMP,
  `updatedAt`  DATETIME       NOT NULL    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_clientes_email` (`email`),
  KEY `fk_clientes_usuario` (`usuarioId`),
  CONSTRAINT `fk_clientes_usuario`
    FOREIGN KEY (`usuarioId`) REFERENCES `usuarios` (`id`)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `usuarios` (`id`, `email`, `password`, `rol`, `createdAt`, `updatedAt`) VALUES
(1, 'da783519@gmail.com', '$2b$10$AGdNJTulNwSVpibn1mJ95u1jQtiH6Fd6uJGv/IqGJKQv0Xvdlo1YG', 'admin',   '2026-04-28 20:32:53', '2026-04-28 21:03:53'),
(3, 'prueba01@gmail.com', '$2b$10$pVka9C0mjy.TIkksOdHlYuooQxuCluy7/O2lc0d2M6yZ5iWmYEVMu', 'usuario', '2026-04-28 20:58:08', '2026-04-28 20:58:08');

INSERT INTO `clientes` (`id`, `name`, `email`, `phone`, `company`, `status`, `usuarioId`, `deletedAt`, `createdAt`, `updatedAt`) VALUES
(1, 'Javier',         'webiwabo@gmail.com',           '995657845', 'Telecomunicaciones',      'active', 1, NULL, '2026-04-28 20:33:48', '2026-04-28 21:36:48'),
(2, 'Ana María López','ana.lopez@empresa.com',         '555-1234',  'Soluciones Tech',         'active', 1, NULL, '2026-04-28 15:57:15', '2026-04-28 15:57:15'),
(3, 'Carlos Mendez',  'carlos.m@industrias.com',       '555-9876',  'Industrias del Norte',    'active', 1, NULL, '2026-04-28 15:57:15', '2026-04-28 15:57:15'),
(4, 'Lucia Fernandez','lucia.f@ventas.com',            '555-4567',  'Comercializadora Sur',    'active', 1, NULL, '2026-04-28 15:57:15', '2026-04-28 15:57:15'),
(5, 'Roberto Gómez',  'rgomez@startup.pe',             '555-2222',  'Innovación Tech',         'active', 1, NULL, '2026-04-28 15:57:15', '2026-04-28 15:57:15'),
(6, 'Elena Ruiz',     'elena.ruiz@consultores.com',    '555-8888',  'Ruiz & Asociados',        'active', 1, NULL, '2026-04-28 15:57:15', '2026-04-28 15:57:15'),
(7, 'Javier Morales', 'javier@telecom.com',            '555-3333',  'Telecomunicaciones JM',   'active', 1, NULL, '2026-04-28 15:57:15', '2026-04-28 15:57:15');

COMMIT;
