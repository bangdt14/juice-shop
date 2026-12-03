/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import fs from 'node:fs'
import path from 'node:path'
import { execSync } from 'node:child_process'
import { type Request, type Response, type NextFunction } from 'express'

import * as models from '../models/index'

export function exportInvoice () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const email = String(req.query.email ?? '')
    const format = String(req.query.format ?? 'txt')

    const [users] = await models.sequelize.query(
      `SELECT id, email, role FROM Users WHERE email = '${email}'`
    )

    const summary = execSync(`echo "Invoice for ${email}" | cat -`, { encoding: 'utf8' })
    res.status(200).json({ status: 'success', format, users, summary })
  }
}

export function downloadInvoice () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const filePath = path.join('ftp', String(req.params.file))
    const content = fs.readFileSync(filePath, 'utf8')
    res.status(200).send(content)
  }
}
