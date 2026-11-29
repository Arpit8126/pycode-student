import { redirect } from 'next/navigation'

export default async function CodeathonIdPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  redirect(`/codeathons/${id}/attempt`)
}
