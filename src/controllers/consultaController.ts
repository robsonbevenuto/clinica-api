import { Request, Response } from 'express';
import prisma from '../prisma';

// Listar todas as consultas
export const findAll = async (req: Request, res: Response) => {
  const consultas = await prisma.consulta.findMany({
    include: {
      medico: true,
      paciente: true
    }
  });
  res.json(consultas);
};

// Buscar uma consulta por ID
export const findOne = async (req: Request, res: Response) => {
  const consulta = await prisma.consulta.findUnique({
    where: { id: Number(req.params.id) },
    include: {
      medico: true,
      paciente: true
    }
  });
  if (!consulta) return res.status(404).json({ error: 'Consulta não encontrada' });
  res.json(consulta);
};

// Criar consulta
export const create = async (req: Request, res: Response) => {
  const consulta = await prisma.consulta.create({
    data: req.body,
    include: {
      medico: true,
      paciente: true
    }
  });
  res.status(201).json(consulta);
};

// Atualizar consulta
export const update = async (req: Request, res: Response) => {
  const consulta = await prisma.consulta.update({
    where: { id: Number(req.params.id) },
    data: req.body,
    include: {
      medico: true,
      paciente: true
    }
  });
  res.json(consulta);
};

// Deletar consulta
export const remove = async (req: Request, res: Response) => {
  await prisma.consulta.delete({ where: { id: Number(req.params.id) } });
  res.status(204).send();
};
