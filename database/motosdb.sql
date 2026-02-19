-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 19-02-2026 a las 14:34:09
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `motosdb`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `cliente`
--

CREATE TABLE `cliente` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `phone` int(11) NOT NULL,
  `email` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `cliente`
--

INSERT INTO `cliente` (`id`, `name`, `phone`, `email`) VALUES
(1, 'Jesús Berrio', 123456789, 'jesus@gmail.com'),
(2, 'Juan Valdez', 1159413644, 'juan@gmail.com'),
(3, 'Antony Suarez', 987546515, 'antony@gmail.com');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `moto`
--

CREATE TABLE `moto` (
  `id` int(11) NOT NULL,
  `placa` varchar(100) NOT NULL,
  `brand` varchar(100) NOT NULL,
  `model` varchar(100) NOT NULL,
  `cylinder` varchar(100) NOT NULL,
  `clienteId` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `moto`
--

INSERT INTO `moto` (`id`, `placa`, `brand`, `model`, `cylinder`, `clienteId`) VALUES
(1, 'XVM888', 'Susuki', '117', '4', 1),
(2, 'YQO993', 'Yamaha', '445', '2', 2),
(3, 'PRU021', 'Pulsar', '884', '4', 3);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `ordenitems`
--

CREATE TABLE `ordenitems` (
  `id` int(11) NOT NULL,
  `workOrderId` int(11) NOT NULL,
  `type` varchar(200) NOT NULL,
  `description` varchar(300) NOT NULL,
  `count` int(11) NOT NULL,
  `unitValue` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `ordenitems`
--

INSERT INTO `ordenitems` (`id`, `workOrderId`, `type`, `description`, `count`, `unitValue`) VALUES
(1, 1, 'Mano de obra', 'Se realizo el cambio de aceite sin problemas. ', 1, 1),
(2, 2, 'Mano de obra', 'Se realizo un cambio de neumáticos. Los anteriores estaban lisos.  ', 2, 2),
(3, 3, 'Respuesto', 'Se debe de cambiar el disco de frenos. ', 1, 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `workorder`
--

CREATE TABLE `workorder` (
  `id` int(11) NOT NULL,
  `motoId` int(11) NOT NULL,
  `entryDate` date NOT NULL,
  `faultDescription` varchar(300) NOT NULL,
  `status` tinyint(1) NOT NULL,
  `total` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `workorder`
--

INSERT INTO `workorder` (`id`, `motoId`, `entryDate`, `faultDescription`, `status`, `total`) VALUES
(1, 1, '2020-02-12', 'Cambio de aceite', 1, 30000),
(2, 2, '2025-11-08', 'Cambio de neumáticos', 1, 200000),
(3, 3, '2024-06-28', 'Lubricación a disco de frenos', 0, 20000);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `cliente`
--
ALTER TABLE `cliente`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `moto`
--
ALTER TABLE `moto`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `placa` (`placa`),
  ADD KEY `clienteId` (`clienteId`);

--
-- Indices de la tabla `ordenitems`
--
ALTER TABLE `ordenitems`
  ADD PRIMARY KEY (`id`),
  ADD KEY `workOrderId` (`workOrderId`);

--
-- Indices de la tabla `workorder`
--
ALTER TABLE `workorder`
  ADD PRIMARY KEY (`id`),
  ADD KEY `motoId` (`motoId`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `cliente`
--
ALTER TABLE `cliente`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `moto`
--
ALTER TABLE `moto`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `ordenitems`
--
ALTER TABLE `ordenitems`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `workorder`
--
ALTER TABLE `workorder`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `moto`
--
ALTER TABLE `moto`
  ADD CONSTRAINT `moto_ibfk_1` FOREIGN KEY (`clienteId`) REFERENCES `cliente` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `ordenitems`
--
ALTER TABLE `ordenitems`
  ADD CONSTRAINT `ordenitems_ibfk_1` FOREIGN KEY (`workOrderId`) REFERENCES `workorder` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `workorder`
--
ALTER TABLE `workorder`
  ADD CONSTRAINT `workorder_ibfk_1` FOREIGN KEY (`motoId`) REFERENCES `moto` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
