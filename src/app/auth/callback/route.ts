import { NextResponse, type NextRequest } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get('code');

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      const requestedNext = request.nextUrl.searchParams.get('next');
      // Résoudre la destination puis vérifier son origine : startsWith('/') seul
      // n'est pas suffisant, car les antislashs peuvent être normalisés en URL externe.
      let destination = new URL('/dashboard', request.url);
      if (requestedNext) {
        try {
          const candidate = new URL(requestedNext, request.url);
          if (
            candidate.origin === request.nextUrl.origin &&
            requestedNext.startsWith('/') &&
            !requestedNext.startsWith('//')
          ) {
            destination = candidate;
          }
        } catch {
          // Une destination invalide retombe sur le tableau de bord.
        }
      }

      return NextResponse.redirect(destination);
    }
  }

  return NextResponse.redirect(new URL('/connexion?erreur=validation', request.url));
}
