import { supabase, Lead } from './supabase'

const ASSIGNEES: Record<string, string> = {
  'ai4autism':     'rachelnguyen.workaholic@gmail.com',
  'job4autism':    'luutuan_jvf@yahoo.com',
  'aquaponic':     'trngoclong627@gmail.com',
  'alpha-schools': 'kimbinh.psy@gmail.com',
  'nbai':          'leduonglam58@gmail.com',
}

export async function submitLead(lead: Lead): Promise<{ success: boolean; error?: string }> {
  const { tab, name, phone } = lead
  if (!phone || !/^(0|\+84)[0-9]{9}$/.test(phone.replace(/\s/g, ''))) {
    return { success: false, error: 'Số điện thoại không hợp lệ' }
  }

  const { error } = await supabase.from('leads').insert({
    ...lead,
    assigned_to: ASSIGNEES[tab] ?? '',
  })

  if (error) return { success: false, error: error.message }
  return { success: true }
}

// Fallback: Formspree nếu Supabase chưa setup
export async function submitLeadFormspree(
  data: Record<string, unknown>
): Promise<{ success: boolean; error?: string }> {
  const formId = process.env.NEXT_PUBLIC_FORMSPREE_ID
  if (!formId || formId === 'your-formspree-id') {
    console.log('Lead form submitted (dev mode):', data)
    return { success: true }
  }
  const res = await fetch(`https://formspree.io/f/${formId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  return res.ok ? { success: true } : { success: false, error: 'Gửi thất bại, thử lại sau' }
}
