import React from 'react'
import { Link } from 'react-router'

export default function PaginationComponent({ page, links }) {
    return (
        <div className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6 border-b-2 border-gray-200">
            <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between bg-gray-200">
                <div>
                    <nav aria-label="Pagination" className="isolate inline-flex -space-x-px rounded-md shadow-xs">
                        <Link
                        to={`${!!links && !!links.prevPage ? `?page=${page - 1}` : `?page=${page}`}`}
                         className={`relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 inset-ring inset-ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0
                          ${!!links && !!links.prevPage ? 'cursor-pointer' : 'cursor-not-allowed'}`}>
                            <span className="sr-only">Previous</span>
                            <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="true" className="size-5">
                                <path d="M11.78 5.22a.75.75 0 0 1 0 1.06L8.06 10l3.72 3.72a.75.75 0 1 1-1.06 1.06l-4.25-4.25a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 0Z" clipRule="evenodd" fillRule="evenodd" />
                            </svg>
                        </Link>
                        {!!links && links.loopableLinks.map((link) => {
                            if (link.number == page) {
                                return (
                                    <Link to={`/?page=${link.number}`} key={link.number} aria-current="page" className="relative z-10 inline-flex items-center bg-indigo-600 px-4 py-2 text-sm font-semibold text-white focus:z-20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">{link.number}</Link>
                                )
                            } else {
                                return (
                                    <Link to={`/?page=${link.number}`} key={link.number} className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-900 inset-ring inset-ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0">{link.number}</Link>
                                )
                            }
                        })}
                        <Link to={`${!!links && !!links.nextPage ? `?page=${page + 1}` : `?page=${page}`}`} className={`relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 inset-ring inset-ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 ${!!links && !!links.nextPage ? 'cursor-pointer' : 'cursor-not-allowed'}`}>
                            <span className="sr-only">Next</span>
                            <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="true" className="size-5">
                                <path d="M8.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" fillRule="evenodd" />
                            </svg>
                        </Link>
                    </nav>
                </div>
            </div>
        </div>
    )
}
