import { useState } from 'react'
import posts from './posts.json'

function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
    return (
        <div>
            <h1>My Blog</h1>
            <p>Welcome to my React Blog!</p>
            <input
    type="text"
    placeholder="Search blog posts..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
/>
<select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
>
    <option value="All">All Categories</option>
    <option value="Technology">Technology</option>
    <option value="Programming">Programming</option>
</select>

            {posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase()) &&
    (category === 'All' || post.category === category)
).map((post) => (
                <div key={post.id}>
                    <h2>{post.title}</h2>
                    <p>{post.description}</p>
                    <p>Category: {post.category}</p>
                </div>
            ))}
        </div>
    )
}

export default App
