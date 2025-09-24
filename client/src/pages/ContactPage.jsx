import { useState } from 'react'
import { Grid, TextField, Button, Alert, Stack, Typography } from '@mui/material'
import axios from 'axios'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [status, setStatus] = useState(null)
  const api = import.meta.env.VITE_API_URL || 'http://localhost:5000'

  const submit = async (e) => {
    e.preventDefault()
    setStatus(null)
    try {
      await axios.post(`${api}/api/leads`, form)
      setStatus({ type: 'success', msg: 'Thanks! We will reach out shortly.' })
      setForm({ name: '', email: '', phone: '', message: '' })
    } catch (err) {
      setStatus({ type: 'error', msg: err.response?.data?.error || 'Something went wrong' })
    }
  }

  return (
    <Stack spacing={2}>
      <Typography variant="h4">Contact Us</Typography>
      {status && <Alert severity={status.type}>{status.msg}</Alert>}
      <form onSubmit={submit}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField label="Name" fullWidth required value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField label="Email" type="email" fullWidth required value={form.email} onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))} />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField label="Phone" fullWidth value={form.phone} onChange={(e) => setForm(f => ({ ...f, phone: e.target.value }))} />
          </Grid>
          <Grid item xs={12}>
            <TextField label="Message" fullWidth multiline minRows={4} value={form.message} onChange={(e) => setForm(f => ({ ...f, message: e.target.value }))} />
          </Grid>
          <Grid item xs={12}>
            <Button type="submit" variant="contained">Submit</Button>
          </Grid>
        </Grid>
      </form>
    </Stack>
  )
}





