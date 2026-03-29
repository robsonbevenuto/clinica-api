import { Request, Response } from 'express';
import prisma from '../prisma';

// Listar todos os médicos
export const findAll = async (req: Request, res: Response) => {
  const medicos = await prisma.medico.findMany();
  res.json(medicos);
};

// Buscar um médico por ID
export const findOne = async (req: Request, res: Response) => {
  const medico = await prisma.medico.findUnique({
    where: { id: Number(req.params.id) }
  });
  if (!medico) return res.status(404).json({ error: 'Médico não encontrado' });
  res.json(medico);
};

// Criar médico
export const create = async (req: Request, res: Response) => {
  const medico = await prisma.medico.create({ data: req.body });
  res.status(201).json(medico);
};

// Atualizar médico
export const update = async (req: Request, res: Response) => {
  const medico = await prisma.medico.update({
    where: { id: Number(req.params.id) },
    data: req.body
  });
  res.json(medico);
};

// Deletar médico
export const remove = async (req: Request, res: Response) => {
  await prisma.medico.delete({ where: { id: Number(req.params.id) } });
  res.status(204).send();
}; 
