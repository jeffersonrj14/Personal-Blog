import Link from 'next/link'
import Image from 'next/image'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { highlight } from 'sugar-high'
import React from 'react'

function Table({ data }) {
  const parsed = typeof data === 'string' ? JSON.parse(data) : data

  let headers = parsed.headers.map((header, index) => (
    <th
      key={index}
      className='border border-neutral-300 dark:border-neutral-600 px-4 py-2 text-left bg-neutral-100 dark:bg-neutral-800'
    >
      {header}
    </th>
  ))
  let rows = parsed.rows.map((row, index) => (
    <tr key={index}>
      {row.map((cell, cellIndex) => (
        <td key={cellIndex} className='border border-neutral-300 dark:border-neutral-600 px-4 py-2'>
          {cell}
        </td>
      ))}
    </tr>
  ))

  return (
    <table className='w-full border-collapse my-4 text-base'>
      <thead>
        <tr>{headers}</tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  )
}

function CustomLink(props) {
  let href = props.href

  if (href.startsWith('/')) {
    return (
      <Link
        className='rounded-sm underline decoration-secondary-green decoration-2 underline-offset-2 hover:decoration-secondary-green/60 focus:decoration-transparent dark:decoration-primary-green dark:hover:decoration-primary-green/60'
        href={href}
        {...props}
      >
        {props.children}
      </Link>
    )
  }

  if (href.startsWith('#')) {
    return <a {...props} />
  }

  return (
    <a
      className='rounded-sm underline decoration-secondary-green decoration-2 underline-offset-2 hover:decoration-secondary-green/60 focus:decoration-transparent dark:decoration-primary-green dark:hover:decoration-primary-green/60'
      target='_blank'
      rel='noopener noreferrer'
      {...props}
    />
  )
}

function Divider() {
  return (
    <hr
      className='h-px border-0 my-8'
      style={{
        backgroundImage: 'repeating-linear-gradient(to right, #555 0 2px, transparent 2px 6px)'
      }}
    />
  )
}

function RoundedImage(props) {
  return <Image alt={props.alt} className='rounded-lg' {...props} />
}

function Code({ children, ...props }) {
  let codeHTML = highlight(children)
  return <code dangerouslySetInnerHTML={{ __html: codeHTML }} {...props} />
}

function slugify(str) {
  return str
    .toString()
    .toLowerCase()
    .trim() // Remove whitespace from both ends of a string
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/&/g, '-and-') // Replace & with 'and'
    .replace(/[^\w\-]+/g, '') // Remove all non-word characters except for -
    .replace(/\-\-+/g, '-') // Replace multiple - with single -
}

function createHeading(level) {
  const Heading = ({ children }) => {
    let slug = slugify(children)
    return React.createElement(
      `h${level}`,
      { id: slug },
      [
        React.createElement('a', {
          href: `#${slug}`,
          key: `link-${slug}`,
          className: 'anchor'
        })
      ],
      children
    )
  }

  Heading.displayName = `Heading${level}`

  return Heading
}

let components = {
  h1: createHeading(1),
  h2: createHeading(2),
  h3: createHeading(3),
  h4: createHeading(4),
  h5: createHeading(5),
  h6: createHeading(6),
  Image: RoundedImage,
  a: CustomLink,
  code: Code,
  hr: Divider,
  Table
}

export function CustomMDX(props) {
  return <MDXRemote {...props} components={{ ...components, ...(props.components || {}) }} />
}
