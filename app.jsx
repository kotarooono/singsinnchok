const { useState, useEffect, useMemo } = React;

// 演劇制作のタスクデータ（リサーチ結果に基づく）
const INITIAL_DATA = {
  currentPhase: "準備・稽古（前期）",
  departments: [
    {
      id: "cast",
      name: "役者",
      icon: "users",
      tasks: [
        { id: "c1", label: "台本の読み合わせ", completed: true },
        { id: "c2", label: "セリフの暗記（1幕）", completed: false },
        { id: "c3", label: "立ち稽古", completed: false },
        { id: "c4", label: "感情表現の練習", completed: false },
      ]
    },
    {
      id: "props",
      name: "大道具・小道具",
      icon: "hammer",
      tasks: [
        { id: "p1", label: "舞台図面の作成", completed: true },
        { id: "p2", label: "材料の買い出し", completed: true },
        { id: "p3", label: "背景パネルの製作", completed: false },
        { id: "p4", label: "主要な小道具の確保", completed: false },
      ]
    },
    {
      id: "costume",
      name: "衣装・メイク",
      icon: "shirt",
      tasks: [
        { id: "cos1", label: "衣装デザイン決定", completed: true },
        { id: "cos2", label: "キャストのサイズ計測", completed: true },
        { id: "cos3", label: "衣装の製作・調達", completed: false },
      ]
    },
    {
      id: "tech",
      name: "音響・照明",
      icon: "music",
      tasks: [
        { id: "t1", label: "BGM/効果音の選定", completed: false },
        { id: "t2", label: "音源の編集", completed: false },
        { id: "t3", label: "照明プランの作成", completed: false },
      ]
    }
  ]
};

const App = () => {
  const [data, setData] = useState(INITIAL_DATA);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [activeDept, setActiveDept] = useState("cast");

  // アイコンの初期化（Lucide）
  useEffect(() => {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }, [activeTab, activeDept, data]);

  const toggleTask = (deptId, taskId) => {
    const newData = { ...data };
    const dept = newData.departments.find(d => d.id === deptId);
    const task = dept.tasks.find(t => t.id === taskId);
    task.completed = !task.completed;
    setData(newData);
  };

  const stats = useMemo(() => {
    let total = 0;
    let completed = 0;
    data.departments.forEach(d => {
      d.tasks.forEach(t => {
        total++;
        if (t.completed) completed++;
      });
    });
    return {
      percent: Math.round((completed / total) * 100),
      total,
      completed
    };
  }, [data]);

  return (
    <div className="app-container">
      <header>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <i data-lucide="theater" style={{ color: 'var(--primary)' }}></i>
            <h1>劇場のリーダー</h1>
          </div>
          <p className="subtitle">クラス劇 進捗管理ダッシュボード</p>
      </header>

      {activeTab === "dashboard" && (
        <div className="fade-in">
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div>
                <span className="subtitle">全体の進捗</span>
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.percent}%</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span className="subtitle">現在のフェーズ</span>
                <div style={{ color: 'var(--primary)', fontWeight: '600' }}>{data.currentPhase}</div>
              </div>
            </div>
            <div className="progress-container">
              <div className="progress-bar-bg">
                <div className="progress-bar-fill" style={{ width: `${stats.percent}%` }}></div>
              </div>
            </div>
          </div>

          <div className="stats-grid">
            <div className="card" style={{ textAlign: 'center' }}>
              <div className="subtitle">完了タスク</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{stats.completed} / {stats.total}</div>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <div className="subtitle" style={{ color: 'var(--accent)' }}>残日数</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>24日</div>
            </div>
          </div>

          <div className="ai-guide">
            <div className="ai-icon">AIアドバイス</div>
            <p style={{ margin: '0', fontSize: '0.9rem' }}>
              <strong>現在の進捗は順調です！</strong><br/>
              今は「立ち稽古」と「大道具製作」が山場です。大道具の進みが少し遅れているようですので、人員の調整を検討してみてください。
            </p>
          </div>
        </div>
      )}

      {activeTab === "tasks" && (
        <div className="fade-in">
          <div className="tab-nav">
            {data.departments.map(dept => (
              <button 
                key={dept.id}
                className={`tab-button ${activeDept === dept.id ? 'active' : ''}`}
                onClick={() => setActiveDept(dept.id)}
              >
                {dept.name}
              </button>
            ))}
          </div>

          <div className="card" style={{ minHeight: '300px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <i data-lucide={data.departments.find(d => d.id === activeDept).icon} style={{ color: 'var(--primary)' }}></i>
              <h2 style={{ fontSize: '1.25rem', margin: '0' }}>{data.departments.find(d => d.id === activeDept).name}のタスク</h2>
            </div>
            
            {data.departments.find(d => d.id === activeDept).tasks.map(task => (
              <div key={task.id} className="task-item" onClick={() => toggleTask(activeDept, task.id)}>
                <div className={`checkbox ${task.completed ? 'checked' : ''}`}>
                  {task.completed && <i data-lucide="check" style={{ width: '16px', color: 'white' }}></i>}
                </div>
                <div className={`task-text ${task.completed ? 'completed' : ''}`}>
                  {task.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "schedule" && (
          <div className="fade-in">
              <div className="card">
                  <h2 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>今後の予定</h2>
                  <div className="task-item">
                      <div className="subtitle" style={{ width: '60px' }}>9月末</div>
                      <div>配役・脚本決定（完了）</div>
                  </div>
                  <div className="task-item" style={{ borderLeft: '2px solid var(--primary)', paddingLeft: '12px' }}>
                      <div className="subtitle" style={{ width: '60px', color: 'var(--primary)' }}>現在</div>
                      <div>立ち稽古・道具製作開始</div>
                  </div>
                  <div className="task-item">
                      <div className="subtitle" style={{ width: '60px' }}>10月中旬</div>
                      <div>通し稽古・音響合わせ</div>
                  </div>
                  <div className="task-item">
                      <div className="subtitle" style={{ width: '60px' }}>10月下旬</div>
                      <div>ゲネプロ・本番</div>
                  </div>
              </div>
          </div>
      )}

      <div className="bottom-nav">
        <div className={`nav-item ${activeTab === "dashboard" ? 'active' : ''}`} onClick={() => setActiveTab("dashboard")}>
          <i data-lucide="layout-dashboard"></i>
          <span>概要</span>
        </div>
        <div className={`nav-item ${activeTab === "tasks" ? 'active' : ''}`} onClick={() => setActiveTab("tasks")}>
          <i data-lucide="list-checks"></i>
          <span>各係タスク</span>
        </div>
        <div className={`nav-item ${activeTab === "schedule" ? 'active' : ''}`} onClick={() => setActiveTab("schedule")}>
          <i data-lucide="calendar"></i>
          <span>日程</span>
        </div>
      </div>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
