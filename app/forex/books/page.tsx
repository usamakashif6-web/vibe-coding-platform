import { PageHeader } from '@/components/forex/page-header'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { BOOK_LIBRARY } from '@/lib/forex/books'

export default function BooksPage() {
  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto">
      <PageHeader emoji="📖" title="Trading Book Library" description="A curated reading list for traders — find these at your preferred bookstore or library." />
      <div className="space-y-2">
        {BOOK_LIBRARY.map((book) => (
          <Card key={book.title} className="gap-1.5">
            <div className="flex items-center justify-between flex-wrap gap-1">
              <span className="font-medium text-sm">{book.title}</span>
              <Badge variant="outline">{book.category}</Badge>
            </div>
            <p className="text-xs text-muted-foreground">by {book.author}</p>
            <p className="text-sm">{book.summary}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
