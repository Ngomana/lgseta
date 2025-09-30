"use client";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@athlon/ui";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function PaginationUI({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationPrevious
          className="hover:cursor-pointer"
          onClick={() => {
            if (currentPage !== 1) {
              onPageChange(currentPage - 1);
            }
          }}
        />
        {totalPages > 1 && <>{currentPage > 1 && <PaginationEllipsis />}</>}

        <PaginationItem className="flex space-x-2 hover:cursor-pointer">
          <PaginationLink isActive>{currentPage}</PaginationLink>
          {totalPages > 2 && currentPage < totalPages && (
            <>
              <PaginationLink
                onClick={() => {
                  if (currentPage + 1 < totalPages) {
                    onPageChange(currentPage + 1);
                  }
                }}
              >
                {currentPage + 1}
              </PaginationLink>
            </>
          )}
        </PaginationItem>
        {totalPages > 1 && (
          <>{currentPage < totalPages - 1 && <PaginationEllipsis />}</>
        )}
        <PaginationNext
          className="hover:cursor-pointer"
          onClick={() => {
            if (currentPage !== totalPages && totalPages !== 0) {
              onPageChange(currentPage + 1);
            }
          }}
        />
      </PaginationContent>
    </Pagination>
  );
}

// export default function Pagination({
//   currentPage,
//   totalPages,
//   onPageChange,
// }: PaginationProps) {
//   return (
//     <div className="flex items-center justify-center mt-4 gap-2">
//       <button
//         onClick={() => onPageChange(currentPage - 1)}
//         disabled={currentPage === 1}
//         className="px-3 py-1 rounded border bg-black text-white disabled:opacity-50"
//       >
//         Previous
//       </button>

//       <span className="text-sm">
//         Page {currentPage} of {totalPages || 1}
//       </span>

//       <button
//         onClick={() => onPageChange(currentPage + 1)}
//         disabled={currentPage === totalPages || totalPages === 0}
//         className="px-3 py-1 rounded border bg-black text-white disabled:opacity-50"
//       >
//         Next
//       </button>
//     </div>
//   );
// }
