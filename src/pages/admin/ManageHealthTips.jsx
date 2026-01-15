import { useState } from 'react';
import { Form, Button, Card, Table, Row, Col, Badge, InputGroup } from 'react-bootstrap';
import AdminLayout from './AdminLayout';
import { useData } from '../../context/DataContext';

const ManageHealthTips = () => {
    const { healthTips, addHealthTip, updateHealthTip, deleteHealthTip } = useData();
    const [view, setView] = useState('list'); // 'list' or 'editor'

    const [currentPost, setCurrentPost] = useState({
        id: null,
        title: '',
        content: '',
        category: 'General',
        tags: '',
        status: 'Draft',
        featuredImage: ''
    });

    const categories = ["General", "Fitness", "Nutrition", "Wellness", "Mental Health", "Disease Prevention"];

    const handleEdit = (post) => {
        setCurrentPost({ ...post, tags: '' });
        setView('editor');
    };

    const handleCreateNew = () => {
        setCurrentPost({
            id: null,
            title: '',
            content: '',
            category: 'General',
            tags: '',
            status: 'Draft',
            featuredImage: ''
        });
        setView('editor');
    };

    const handleSave = () => {
        if (!currentPost.title) return alert("Title is required");

        if (currentPost.id) {
            // Update
            const updatedTip = { ...currentPost, date: new Date().toISOString().split('T')[0] };
            updateHealthTip(updatedTip);
        } else {
            // Create
            const newTip = {
                ...currentPost,
                id: Date.now(),
                author: "Admin",
                date: new Date().toISOString().split('T')[0]
            };
            addHealthTip(newTip);
        }
        setView('list');
    };

    const handleDelete = (id) => {
        if (window.confirm("Move this post to trash?")) {
            deleteHealthTip(id);
        }
    };

    const [showPreview, setShowPreview] = useState(false);

    // 1. Text Formatting Helper
    const insertFormattedText = (tag, type = 'wrap') => {
        const textarea = document.getElementById('post-content-editor');
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const text = currentPost.content;
        const selectedText = text.substring(start, end);

        let newText = '';
        let newCursorPos = 0;

        if (type === 'wrap') {
            // Check if already wrapped
            const isWrapped = text.substring(start - tag.length, start) === tag && text.substring(end, end + tag.length) === tag;
            if (isWrapped) {
                // Unwrap
                newText = text.substring(0, start - tag.length) + selectedText + text.substring(end + tag.length);
                newCursorPos = end - tag.length;
            } else {
                // Wrap
                newText = text.substring(0, start) + tag + selectedText + tag + text.substring(end);
                newCursorPos = end + tag.length;
            }
        } else if (type === 'line') {
            // For lists, quotes etc.
            newText = text.substring(0, start) + '\n' + tag + ' ' + selectedText + text.substring(end);
            newCursorPos = start + tag.length + 2 + selectedText.length;
        }

        setCurrentPost({ ...currentPost, content: newText });

        // Restore focus and selection
        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(newCursorPos, newCursorPos);
        }, 0);
    };

    // 2. Image Upload Helper (Base64)
    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setCurrentPost({ ...currentPost, featuredImage: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    // 3. Save Draft Action
    const handleSaveDraft = () => {
        if (!currentPost.title) return alert("Title is required even for a draft.");
        const draftPost = {
            ...currentPost,
            id: currentPost.id || Date.now(),
            status: 'Draft',
            date: new Date().toISOString().split('T')[0],
            author: currentPost.author || "Admin"
        };

        if (currentPost.id) updateHealthTip(draftPost);
        else addHealthTip(draftPost);

        alert("Draft saved successfully!");
        setView('list');
    };

    // 4. Basic Markdown Parser for Preview
    const renderPreviewContent = (text) => {
        if (!text) return "Nothing to preview...";
        let html = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/- (.*?)\n/g, '<li>$1</li>')
            .replace(/> (.*?)\n/g, '<blockquote class="blockquote border-start border-4 border-info ps-3 my-3">$1</blockquote>')
            .replace(/\n/g, '<br />');
        return <div dangerouslySetInnerHTML={{ __html: html }} />;
    };

    return (
        <AdminLayout>
            {view === 'list' ? (
                // LIST VIEW
                <>
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <div>
                            <h2 className="text-light fw-bold fs-3">Health Tips Posts</h2>
                            <p className="text-secondary small mb-0">Manage your blog posts and health articles.</p>
                        </div>
                        <Button variant="light" className="rounded-pill px-4 fw-medium" onClick={handleCreateNew}>
                            <i className="bi bi-plus-lg me-2"></i> Add New Post
                        </Button>
                    </div>

                    <Card className="glass-card border-0">
                        <Card.Body className="p-0">
                            <div className="table-responsive rounded-3">
                                <Table hover variant="dark" className="align-middle mb-0 bg-transparent glass-table">
                                    <thead className="text-secondary small text-uppercase bg-dark bg-opacity-25 border-bottom border-secondary border-opacity-25">
                                        <tr>
                                            <th className="ps-4 py-3">Title</th>
                                            <th>Author</th>
                                            <th>Category</th>
                                            <th>Date</th>
                                            <th className="text-end pe-4">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="border-top-0">
                                        {healthTips.map(post => (
                                            <tr key={post.id}>
                                                <td className="ps-4 py-3">
                                                    <div className="fw-bold text-light mb-1">{post.title}</div>
                                                    <div className="small">
                                                        <span className={`text-${post.status === 'Published' ? 'success' : 'warning'}`}>{post.status}</span>
                                                    </div>
                                                </td>
                                                <td className="text-secondary">{post.author}</td>
                                                <td><Badge bg="secondary" className="bg-opacity-25 text-light fw-normal border border-secondary border-opacity-25">{post.category}</Badge></td>
                                                <td className="text-secondary small">{post.date}</td>
                                                <td className="text-end pe-4">
                                                    <Button variant="link" className="text-info p-0 me-3" onClick={() => handleEdit(post)}>Edit</Button>
                                                    <Button variant="link" className="text-danger p-0" onClick={() => handleDelete(post.id)}>Trash</Button>
                                                </td>
                                            </tr>
                                        ))}
                                        {healthTips.length === 0 && (
                                            <tr>
                                                <td colSpan="5" className="text-center py-5 text-secondary">No posts found.</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </Table>
                            </div>
                        </Card.Body>
                    </Card>
                </>
            ) : (
                // EDITOR VIEW (WordPress Style)
                <>
                    <div className="d-flex align-items-center justify-content-between mb-3">
                        <div className="d-flex align-items-center">
                            <Button variant="outline-light" size="sm" className="me-3 rounded-circle" style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setView('list')}>
                                <i className="bi bi-arrow-left"></i>
                            </Button>
                            <h4 className="mb-0 fw-bold text-light">{currentPost.id ? 'Edit Post' : 'Add New Post'}</h4>
                        </div>
                    </div>

                    <Row className="h-100">
                        {/* Main Editor Column */}
                        <Col lg={9}>
                            <Card className="glass-card border-0 mb-4">
                                <Card.Body className="p-4">
                                    <Form.Control
                                        type="text"
                                        placeholder="Add title"
                                        className="bg-transparent text-light border-0 fs-1 fw-bold p-0 mb-4 shadow-none placeholder-secondary"
                                        style={{ outline: 'none' }}
                                        value={currentPost.title}
                                        onChange={(e) => setCurrentPost({ ...currentPost, title: e.target.value })}
                                    />

                                    <div className="border-top border-secondary border-opacity-25 pt-4">
                                        {/* Functional Toolbar */}
                                        <div className="d-flex gap-3 mb-3 text-secondary border-bottom border-secondary border-opacity-10 pb-2">
                                            <i className="bi bi-type-bold cursor-pointer hover-text-light" title="Bold" onClick={() => insertFormattedText('**')}></i>
                                            <i className="bi bi-type-italic cursor-pointer hover-text-light" title="Italic" onClick={() => insertFormattedText('*')}></i>
                                            <i className="bi bi-list-ul cursor-pointer hover-text-light" title="List" onClick={() => insertFormattedText('-', 'line')}></i>
                                            <i className="bi bi-blockquote-left cursor-pointer hover-text-light" title="Quote" onClick={() => insertFormattedText('>', 'line')}></i>
                                            <div className="vr bg-secondary opacity-25 mx-2"></div>
                                            <small className="text-muted d-flex align-items-center">Markdown Supported</small>
                                        </div>

                                        <Form.Control
                                            as="textarea"
                                            id="post-content-editor"
                                            placeholder="Start writing..."
                                            className="bg-transparent text-light border-0 p-0 shadow-none"
                                            style={{ minHeight: '500px', resize: 'none', fontSize: '1.1rem', lineHeight: '1.6' }}
                                            value={currentPost.content}
                                            onChange={(e) => setCurrentPost({ ...currentPost, content: e.target.value })}
                                        />
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>

                        {/* Sidebar Column */}
                        <Col lg={3}>
                            {/* Publish Meta Box */}
                            <Card className="glass-card border-0 mb-3">
                                <Card.Header className="bg-transparent border-bottom border-secondary border-opacity-25 fw-bold text-light py-3">
                                    Publish
                                </Card.Header>
                                <Card.Body>
                                    <div className="d-flex justify-content-between mb-3">
                                        <Button variant="outline-secondary" size="sm" onClick={handleSaveDraft}>Save Draft</Button>
                                        <Button variant="outline-light" size="sm" onClick={() => setShowPreview(true)}>Preview</Button>
                                    </div>

                                    <div className="mb-3 text-secondary small">
                                        <div className="mb-2"><i className="bi bi-eye me-2"></i> Visibility: <span className="text-light fw-bold">Public</span></div>
                                        <div className="mb-2"><i className="bi bi-calendar3 me-2"></i> Publish: <span className="text-light fw-bold">Immediately</span></div>
                                        <div className="mb-2"><i className="bi bi-person me-2"></i> Author: <span className="text-light fw-bold">{currentPost.author || 'Admin'}</span></div>
                                    </div>

                                    <div className="d-grid pt-2 border-top border-secondary border-opacity-25">
                                        <Button variant="primary" onClick={() => { setCurrentPost({ ...currentPost, status: 'Published' }); handleSave(); }}>
                                            {currentPost.id ? 'Update' : 'Publish'}
                                        </Button>
                                    </div>
                                </Card.Body>
                            </Card>

                            {/* Categories Meta Box */}
                            <Card className="glass-card border-0 mb-3">
                                <Card.Header className="bg-transparent border-bottom border-secondary border-opacity-25 fw-bold text-light py-3">
                                    Categories
                                </Card.Header>
                                <Card.Body>
                                    <div style={{ maxHeight: '150px', overflowY: 'auto' }}>
                                        {categories.map(cat => (
                                            <Form.Check
                                                key={cat}
                                                type="checkbox"
                                                id={`cat-${cat}`}
                                                label={cat}
                                                checked={currentPost.category === cat}
                                                onChange={() => setCurrentPost({ ...currentPost, category: cat })}
                                                className="mb-2 text-secondary custom-checkbox"
                                            />
                                        ))}
                                    </div>
                                </Card.Body>
                            </Card>

                            {/* Featured Image Meta Box */}
                            <Card className="glass-card border-0 mb-3">
                                <Card.Header className="bg-transparent border-bottom border-secondary border-opacity-25 fw-bold text-light py-3">
                                    Featured Image
                                </Card.Header>
                                <Card.Body>
                                    <label className="w-100 cursor-pointer">
                                        <div className="bg-dark bg-opacity-50 border border-secondary border-opacity-25 rounded p-3 text-center mb-2 hover-bg-opacity-10 transition-all" style={{ borderStyle: 'dashed' }}>
                                            {currentPost.featuredImage ? (
                                                <img src={currentPost.featuredImage} alt="Preview" className="img-fluid rounded" />
                                            ) : (
                                                <div className="py-3 text-secondary">
                                                    <i className="bi bi-image fs-1 d-block mb-2"></i>
                                                    <small>Click to set image</small>
                                                </div>
                                            )}
                                        </div>
                                        <input type="file" className="d-none" accept="image/*" onChange={handleImageUpload} />
                                    </label>
                                    {currentPost.featuredImage && (
                                        <Button variant="link" className="text-danger p-0 small text-decoration-none" onClick={(e) => { e.preventDefault(); setCurrentPost({ ...currentPost, featuredImage: '' }) }}>Remove featured image</Button>
                                    )}
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>

                    {/* Preview Modal */}
                    <div className={`modal fade ${showPreview ? 'show' : ''}`} style={{ display: showPreview ? 'block' : 'none', background: 'rgba(0,0,0,0.8)' }} tabIndex="-1">
                        <div className="modal-dialog modal-lg modal-dialog-centered">
                            <div className="glass-modal-content modal-content text-light border-0">
                                <div className="modal-header border-bottom border-secondary border-opacity-25">
                                    <h5 className="modal-title">Preview: {currentPost.title}</h5>
                                    <button type="button" className="btn-close btn-close-white" onClick={() => setShowPreview(false)}></button>
                                </div>
                                <div className="modal-body p-5">
                                    {currentPost.featuredImage && (
                                        <img src={currentPost.featuredImage} alt="Cover" className="w-100 rounded-4 mb-4 object-fit-cover" style={{ height: '300px' }} />
                                    )}
                                    <h1 className="display-4 fw-bold mb-3">{currentPost.title}</h1>
                                    <div className="d-flex align-items-center gap-3 text-secondary mb-4">
                                        <small>{currentPost.author || 'Admin'}</small>
                                        <small>•</small>
                                        <small>{new Date().toLocaleDateString()}</small>
                                        <small>•</small>
                                        <Badge bg="info" className="bg-opacity-25 text-info border border-info border-opacity-25">{currentPost.category}</Badge>
                                    </div>
                                    <div className="fs-5 text-light opacity-75" style={{ lineHeight: '1.8' }}>
                                        {renderPreviewContent(currentPost.content)}
                                    </div>
                                </div>
                                <div className="modal-footer border-top border-secondary border-opacity-25">
                                    <Button variant="secondary" onClick={() => setShowPreview(false)}>Close Preview</Button>
                                    <Button variant="primary" onClick={() => setShowPreview(false)}>Continue Editing</Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </AdminLayout>
    );
};
export default ManageHealthTips;
