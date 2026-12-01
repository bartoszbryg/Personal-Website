// Research Focus node popup data
const NODE_DATA = {
  hpc: {
    title: 'High Performance Computing',
    desc: 'I build and tune parallel algorithms on multi-node HPC clusters with Chapel, Open MPI and OpenMP, on graphs with billions of edges.',
    links: [
      { label: 'Arkouda-NJIT on GitHub', icon: 'fab fa-github', url: 'https://github.com/Bears-R-Us/arkouda-njit' }
    ]
  },
  'parallel-graph': {
    title: 'Parallel Graph Algorithms',
    desc: 'HiPerMotif, our parallel subgraph search algorithm, runs up to 66× faster than leading solvers and was the only tested method to process the 147M-edge H01 human brain connectome.',
    links: [
      { label: 'HiPerMotif paper (IEEE HPEC 2025)', icon: 'fas fa-file-alt', url: 'https://arxiv.org/abs/2507.04130' },
      { label: 'GitHub branch', icon: 'fab fa-github', url: 'https://github.com/Bears-R-Us/arkouda-njit/tree/HiPerMotif-Paper' }
    ]
  },
  'large-scale': {
    title: 'Large-Scale Graph Analytics',
    desc: 'I contribute to Arachne, an open-source graph analytics framework built on Arkouda, working on algorithms and data structures for billion-edge graphs on distributed systems.',
    links: [
      { label: 'Arkouda-NJIT on GitHub', icon: 'fab fa-github', url: 'https://github.com/Bears-R-Us/arkouda-njit' }
    ]
  },
  distributed: {
    title: 'Distributed Programming',
    desc: 'With Hewlett Packard Enterprise, I co-developed a multi-node BFS in Chapel that runs 76× faster than its previous version by aggregating communication. The work was presented at ChapelCon \'25.',
    links: [
      { label: 'ChapelCon \'25 slides', icon: 'fas fa-file-alt', url: 'https://chapel-lang.org/ChapelCon/2025/2025-10-08-Custom-Aggregators.pdf' }
    ]
  },
  algorithm: {
    title: 'Algorithm Design to Solve Real-World Dataset Problems',
    desc: 'I design scalable algorithms for real graph data, from community detection in citation networks and pattern search in brain connectomes to fraud detection in blockchain transaction graphs.',
    links: [
      { label: 'Cluster_Analysis branch', icon: 'fab fa-github', url: 'https://github.com/Bears-R-Us/arkouda-njit/tree/Cluster_Analysis' },
      { label: 'CAM project slides', icon: 'fas fa-file-powerpoint', url: 'https://view.officeapps.live.com/op/view.aspx?src=https://www.bartoszbryg.com/slides/CAM-Project-Presentation.pptx' }
    ]
  },
  ml: {
    title: 'Machine Learning & AI Systems',
    desc: 'I work on machine learning for graph data and on the systems that make AI reliable at scale. At NJIT, I compute exact structural features that make graph neural networks more expressive (IEEE HPEC 2026). At ETH Zürich\'s SPCL, I lead the benchmarking of GraphSeek, an LLM agent for graph analytics.',
    links: [
      { label: 'GraphSeek on arXiv', icon: 'fas fa-file-alt', url: 'https://arxiv.org/abs/2602.11052' },
      { label: 'HPEC 2026 paper', icon: 'fas fa-file-alt', url: 'https://davidbader.net/publication/2026-dbb/' }
    ]
  },
  community: {
    title: 'Network Community Detection',
    desc: 'We scaled well-connected community detection to graphs with over 2 billion edges in under 10 minutes on 128 cores. I co-designed and built the distributed-memory executor, and two co-authored papers came from this work.',
    links: [
      { label: 'Applied Network Science paper', icon: 'fas fa-file-alt', url: 'https://doi.org/10.1007/s41109-026-00818-y' },
      { label: 'Complex Networks paper', icon: 'fas fa-file-alt', url: 'https://arxiv.org/abs/2509.02590' },
      { label: 'IKC presentation', icon: 'fas fa-file-powerpoint', url: 'https://view.officeapps.live.com/op/view.aspx?src=https://www.bartoszbryg.com/slides/IKC-Presentation.pptx' }
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // Inject last-updated date (written by pre-commit hook into index.html)
  const el = document.getElementById('last-updated-date');
  if (el && !el.textContent.trim()) {
    // Fallback: use browser's document.lastModified if no date was injected
    const d = new Date(document.lastModified);
    el.textContent = d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  // Node popup logic
  const modal = document.getElementById('node-modal');
  const mTitle = document.getElementById('node-modal-title');
  const mDesc = document.getElementById('node-modal-desc');
  const mMyWork = document.getElementById('node-modal-mywork');
  const mLearn = document.getElementById('node-modal-learnmore');
  const mClose = document.querySelector('.node-modal-close');

  const linksContainer = document.getElementById('node-modal-links');

  document.querySelectorAll('.node[data-node]').forEach(node => {
    node.addEventListener('click', () => {
      const data = NODE_DATA[node.dataset.node];
      if (!data) return;
      mTitle.textContent = data.title;
      mDesc.textContent = data.desc;
      linksContainer.innerHTML = '';

      data.links.forEach(link => {
        const a = document.createElement('a');
        a.href = link.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.className = 'node-btn node-btn--primary';
        a.innerHTML = `<i class="${link.icon}"></i><span>${link.label}</span>`;
        linksContainer.appendChild(a);
      });
      modal.classList.add('active');
    });
  });

  const closeModal = () => modal.classList.remove('active');
  mClose.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { 
    if (e.target === modal) 
      closeModal(); 
    });
  document.addEventListener('keydown', e => { 
    if (e.key === 'Escape') closeModal(); 
  });

  document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.course-card');
      const type = btn.getAttribute('data-type');
      const section = card.querySelector(`.${type}`);
      const isVisible = getComputedStyle(section).display === 'block';

      section.style.display = isVisible ? 'none' : 'block';

      if (type === 'description') {
        btn.textContent = isVisible ? '▼ Show Description' : '▲ Hide Description';
      } else if (type === 'course-projects') {
        btn.textContent = isVisible ? '▼ Show Projects' : '▲ Hide Projects';
      }
    });
  });
});