import { Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import type { Publication } from '@/data/realmData'
import { useCopy } from '@/lib/use-copy'

type BibtexDialogProps = {
  publication: Publication | null
  onOpenChange: (open: boolean) => void
}

export function BibtexDialog({ publication, onOpenChange }: BibtexDialogProps) {
  const { copiedKey, copy } = useCopy()
  const copied = publication !== null && copiedKey === publication.id

  return (
    <Dialog open={publication !== null} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-serif text-xl font-normal leading-snug text-balance">
            Cite this work
          </DialogTitle>
          <DialogDescription className="text-pretty">{publication?.title}</DialogDescription>
        </DialogHeader>
        <pre className="max-h-80 overflow-auto whitespace-pre-wrap break-words rounded-lg border bg-hero p-4 font-mono text-xs leading-relaxed text-hero-foreground">
          <code>{publication?.bibtex}</code>
        </pre>
        <DialogFooter>
          <Button
            onClick={() => publication && copy(publication.id, publication.bibtex)}
            className="min-w-32"
          >
            {copied ? <Check data-icon="inline-start" /> : <Copy data-icon="inline-start" />}
            {copied ? 'Copied' : 'Copy BibTeX'}
          </Button>
        </DialogFooter>
        <p className="sr-only" aria-live="polite">
          {copied ? 'BibTeX copied to clipboard' : ''}
        </p>
      </DialogContent>
    </Dialog>
  )
}
