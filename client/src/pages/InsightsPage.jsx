import { useEffect, useState } from 'react'
import { Grid, Card, CardContent, Typography, TextField, Button, Stack } from '@mui/material'
import axios from 'axios'

export default function InsightsPage() {
  const [posts, setPosts] = useState([])
  const [form, setForm] = useState({ title: '', slug: '', content: '' })

  const api = import.meta.env.VITE_API_URL || 'http://localhost:5000'

  const fetchPosts = () => {
    axios.get(`${api}/api/posts`).then(r => setPosts(r.data))
  }

  useEffect(() => { fetchPosts() }, [])

  const submit = async (e) => {
    e.preventDefault()
    if (!form.title || !form.slug || !form.content) return
    await axios.post(`${api}/api/posts`, { ...form, excerpt: form.content.slice(0, 120) })
    setForm({ title: '', slug: '', content: '' })
    fetchPosts()
  }

  return (
    <Stack spacing={3}>
      <Typography variant="h4">Insights / Blog</Typography>
      <form onSubmit={submit}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <TextField label="Title" fullWidth value={form.title} onChange={(e) => setForm(f => ({ ...f, title: e.target.value }))} />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField label="Slug" fullWidth value={form.slug} onChange={(e) => setForm(f => ({ ...f, slug: e.target.value }))} />
          </Grid>
          <Grid item xs={12} md={4}>
            <Button type="submit" variant="contained" sx={{ height: '100%' }}>Publish</Button>
          </Grid>
          <Grid item xs={12}>
            <TextField label="Content" fullWidth multiline minRows={4} value={form.content} onChange={(e) => setForm(f => ({ ...f, content: e.target.value }))} />
          </Grid>
        </Grid>
      </form>

      <Grid container spacing={3}>
        {posts.map((p) => (
          <Grid item xs={12} md={6} key={p._id}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h6">{p.title}</Typography>
                <Typography variant="caption" color="text.secondary">/{p.slug}</Typography>
                <Typography variant="body2" mt={1}>{p.excerpt || p.content?.slice(0, 140)}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Stack>
  )
}






