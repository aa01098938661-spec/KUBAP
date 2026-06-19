// KUBAP 5.0 SPA Router & State Management

const mockSeniors = [
    { id: 1, name: '김고대', dept: '경영학과 20학번', tags: ['맛집탐방', 'ENTJ', '밥사줌'], img: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', intro: '경영대 맛집 섭렵했습니다. 후배님 환영해요!' },
    { id: 2, name: '이호랑', dept: '컴퓨터공학과 21학번', tags: ['코딩', 'INFP', '더치페이', '카페투어'], img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', intro: '같이 모각코 하실 분 구해요!' },
    { id: 3, name: '박크림슨', dept: '의과대학 19학번', tags: ['운동', 'ESTJ', '밥사줌', '술자리'], img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', intro: '바쁘지만 밥은 잘 사줍니다. 의대 생활 궁금하면 ㄱㄱ' },
    { id: 4, name: '최안암', dept: '국어국문학과 22학번', tags: ['전시회', 'ENFP', '더치페이', '밴드'], img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', intro: '안암골 힙한 카페 다 알아요~' },
    { id: 5, name: '정참살이', dept: '미디어학부 21학번', tags: ['사진', 'ISFJ', '밥얻어먹음', '맛집탐방'], img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', intro: '사진 예쁘게 찍어드릴게요. 맛있는 거 사주세요!' }
];

const mockRestaurants = [
    { id: 1, name: '크림슨 돈까스', rating: 4.5, category: '일식', img: 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 2, name: '안암 쌀국수집', rating: 4.8, category: '아시안', img: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 3, name: '참살이골 고깃집', rating: 4.2, category: '한식', img: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
];

const mockReviews = [
    { id: 1, restaurantId: 1, author: '김고대', avatar: mockSeniors[0].img, rating: 4, text: '돈까스가 바삭하고 맛있어요. 양도 많아서 후배 사주기 좋습니다.', date: '2026-06-15' },
    { id: 2, restaurantId: 2, author: '익명', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Oliver', rating: 5, text: '국물이 진짜 진하고 맛있습니다 ㅠㅠ 웨이팅이 좀 있어요.', date: '2026-06-18' },
    { id: 3, restaurantId: 1, author: '박크림슨', avatar: mockSeniors[2].img, rating: 5, text: '치즈 돈까스 무조건 시키세요!!', date: '2026-06-10' }
];

const state = {
    user: {
        avatar: null, // User must upload a photo
        studentId: '',
        role: '',
        tendency: '',
        mbti: '',
        tags: []
    },
    currentView: 'landing',
    viewParams: {},
    authCode: null,
    matches: [...mockSeniors].filter(m => m.id !== 3),
    currentMatchIndex: 0,
    activeChats: [],
    currentChatId: null,
    isTyping: false,
    incomingRequest: {
        active: true,
        match: mockSeniors.find(m => m.id === 3)
    },
    restaurants: [...mockRestaurants],
    reviews: [...mockReviews]
};

const aiResponses = [
    "오 좋아요! 언제 시간 되시나요?",
    "제가 요즘 과제가 좀 많은데 주말은 어떠신가요?",
    "안암역 근처에 진짜 맛있는 곳 아는데 거기로 갈까요?",
    "좋습니다ㅎㅎ 선호하는 메뉴 있으신가요?",
    "앗 그날은 동아리 회식이 있어서요 ㅠㅠ 다른 날은 어떠세요?",
    "ㅋㅋㅋ 저도 그 생각 했어요!",
    "아 진짜요? 대박 ㅋㅋㅋㅋ",
    "네 맞아요! 고대 생활 어떠세요 요즘?",
    "👍👍👍"
];

const views = {
    landing: () => `
        <div class="view" style="justify-content: center; align-items: center; text-align: center;">
            <div class="logo-container">
                <div class="logo-text">KUBAP</div>
                <p>가장 완벽한 대학생 밥약 매칭 플랫폼</p>
            </div>
            <p style="margin-bottom: 2rem;">선배와의 맛있는 식사, 지금 바로 시작하세요.</p>
            <button class="btn btn-primary" onclick="navigate('auth')">
                학교 이메일로 시작하기 <i class="fa-solid fa-arrow-right"></i>
            </button>
        </div>
    `,
    auth: () => `
        <div class="view">
            <div class="top-bar">
                <i class="fa-solid fa-chevron-left" onclick="navigate('landing')" style="cursor:pointer;"></i>
                <div class="top-bar-title">학교 인증</div>
                <div style="width:20px;"></div>
            </div>
            <div style="margin-top: 2rem;">
                <h2 style="margin-bottom: 1rem;">학교 이메일을<br>입력해주세요</h2>
                <p style="margin-bottom: 2rem;">안전한 매칭을 위해 고대생 인증이 필요합니다.</p>
                
                <div class="input-group">
                    <label class="input-label">학교 포털 이메일</label>
                    <div style="display:flex; gap:0.5rem;">
                        <input type="text" class="input-field" placeholder="student" id="emailInput">
                        <span style="display:flex; align-items:center; color:var(--color-text-muted);">@korea.ac.kr</span>
                    </div>
                </div>
                
                <button class="btn btn-outline" style="margin-bottom: 1.5rem;" onclick="sendAuthCode()">인증번호 받기</button>
                
                <div class="input-group">
                    <label class="input-label">인증번호</label>
                    <input type="text" inputmode="numeric" maxlength="6" oninput="this.value = this.value.replace(/[^0-9]/g, '')" class="input-field" placeholder="6자리 숫자 입력" id="authCodeInput">
                </div>
                
                <button class="btn btn-primary" onclick="verifyAuthCode()">인증 완료</button>
            </div>
        </div>
    `,
    profile: () => `
        <div class="view">
            <div class="top-bar">
                <div class="top-bar-title" style="margin: 0 auto;">프로필 등록</div>
            </div>
            <div style="margin-top: 1.5rem;">
                <h2 style="margin-bottom: 1.5rem;">나를 표현할<br>사진을 등록하세요</h2>
                
                <div style="text-align:center; margin-bottom: 2rem;">
                    <div style="width:120px; height:120px; border-radius:50%; background-color:#eee; border:2px dashed var(--color-border); margin:0 auto; display:flex; justify-content:center; align-items:center; overflow:hidden; cursor:pointer;" onclick="document.getElementById('profilePhotoUpload').click()">
                        ${state.user.avatar ? `<img src="${state.user.avatar}" style="width:100%; height:100%; object-fit:cover;">` : `<i class="fa-solid fa-camera" style="font-size:2rem; color:#ccc;"></i>`}
                    </div>
                    <p style="font-size:0.875rem; color:var(--color-text-muted); margin-top:0.5rem;">클릭하여 사진 업로드</p>
                    <input type="file" id="profilePhotoUpload" accept="image/*" style="display:none;" onchange="handleProfilePhoto(this)">
                </div>

                <div class="input-group">
                    <label class="input-label">학번</label>
                    <input type="text" inputmode="numeric" maxlength="2" oninput="this.value = this.value.replace(/[^0-9]/g, '')" class="input-field" placeholder="예: 24" id="studentIdInput" value="${state.user.studentId}">
                </div>
                
                <div class="input-group">
                    <label class="input-label">역할 선택</label>
                    <div class="tag-group">
                        <div class="tag ${state.user.role === '새내기 (후배)' ? 'selected' : ''}" onclick="toggleTag(this, 'role')">새내기 (후배)</div>
                        <div class="tag ${state.user.role === '헌내기 (선배)' ? 'selected' : ''}" onclick="toggleTag(this, 'role')">헌내기 (선배)</div>
                    </div>
                </div>

                <div class="input-group">
                    <label class="input-label">밥약 성향</label>
                    <div class="tag-group">
                        <div class="tag ${state.user.tendency === '밥 사줄게요 💳' ? 'selected' : ''}" onclick="toggleTag(this, 'tendency')">밥 사줄게요 💳</div>
                        <div class="tag ${state.user.tendency === '밥 얻어먹을래요 😋' ? 'selected' : ''}" onclick="toggleTag(this, 'tendency')">밥 얻어먹을래요 😋</div>
                        <div class="tag ${state.user.tendency === '더치페이 💸' ? 'selected' : ''}" onclick="toggleTag(this, 'tendency')">더치페이 💸</div>
                    </div>
                </div>

                <div class="input-group">
                    <label class="input-label">MBTI (영어 대문자 4자)</label>
                    <input type="text" class="input-field" placeholder="예: ENFP" id="mbtiInput" value="${state.user.mbti}" maxlength="4" style="text-transform: uppercase;" oninput="this.value = this.value.toUpperCase().replace(/[^A-Z]/g, '')">
                </div>

                <div class="input-group">
                    <label class="input-label">관심사 태그 (최소 1개 이상)</label>
                    <div class="tag-group" id="interestTags">
                        <div class="tag ${state.user.tags.includes('맛집탐방') ? 'selected' : ''}" onclick="toggleMultiTag(this)">맛집탐방</div>
                        <div class="tag ${state.user.tags.includes('카페투어') ? 'selected' : ''}" onclick="toggleMultiTag(this)">카페투어</div>
                        <div class="tag ${state.user.tags.includes('취업/진로') ? 'selected' : ''}" onclick="toggleMultiTag(this)">취업/진로</div>
                        <div class="tag ${state.user.tags.includes('코딩') ? 'selected' : ''}" onclick="toggleMultiTag(this)">코딩</div>
                        <div class="tag ${state.user.tags.includes('동아리') ? 'selected' : ''}" onclick="toggleMultiTag(this)">동아리</div>
                        <div class="tag ${state.user.tags.includes('술자리') ? 'selected' : ''}" onclick="toggleMultiTag(this)">술자리</div>
                        <div class="tag ${state.user.tags.includes('전시회') ? 'selected' : ''}" onclick="toggleMultiTag(this)">전시회</div>
                        <div class="tag ${state.user.tags.includes('밴드') ? 'selected' : ''}" onclick="toggleMultiTag(this)">밴드</div>
                        ${state.user.tags.filter(t => !['맛집탐방','카페투어','취업/진로','코딩','동아리','술자리','전시회','밴드'].includes(t)).map(t => `<div class="tag selected" onclick="toggleMultiTag(this)">${t}</div>`).join('')}
                        <div class="tag" style="background:white; border-style:dashed;">
                            <input type="text" class="custom-tag-input" id="customTag" placeholder="+ 직접 입력" onkeypress="handleCustomTag(event)">
                        </div>
                    </div>
                </div>
                
                <button class="btn btn-primary" onclick="validateProfile()" style="margin-top: 1rem;">KUBAP 시작하기</button>
            </div>
        </div>
    `,
    match: () => {
        if(state.currentMatchIndex >= state.matches.length) {
            return `
                <div class="view" style="justify-content:center; align-items:center; text-align:center;">
                    <h2>오늘의 추천을<br>모두 확인했습니다!</h2>
                    <p style="margin-top:1rem;">내일 새로운 선배들을 소개해드릴게요.</p>
                    <button class="btn btn-outline" style="margin-top:2rem;" onclick="state.currentMatchIndex=0; render();">다시 보기</button>
                    ${getBottomNav('match')}
                </div>
            `;
        }

        const match = state.matches[state.currentMatchIndex];
        return `
            <div class="view" style="padding: 1rem;">
                <div class="top-bar" style="margin-bottom: 1rem; border:none; padding:0;">
                    <div class="logo-text" style="font-size: 1.5rem; margin:0;">KUBAP</div>
                    <div style="position:relative; cursor:pointer;" onclick="handleNotification()">
                        <i class="fa-solid fa-bell" style="font-size:1.25rem; color:var(--color-text-muted);"></i>
                        ${state.incomingRequest.active ? `<div style="position:absolute; top:-2px; right:-2px; width:10px; height:10px; background:var(--color-secondary); border-radius:50%;"></div>` : ''}
                    </div>
                </div>
                
                <h3 style="margin-bottom: 1rem;">오늘의 추천 밥약 상대</h3>
                
                <div class="match-card">
                    <img src="${match.img}" class="match-card-img" alt="Profile">
                    <div class="match-card-info">
                        <h3>${match.name}</h3>
                        <p style="margin-bottom: 0.5rem;">${match.dept}</p>
                        <p style="margin-bottom: 0.5rem; font-style:italic;">"${match.intro}"</p>
                        <div class="tag-group">
                            ${match.tags.map(tag => `<span style="background:rgba(255,255,255,0.2); padding:0.2rem 0.6rem; border-radius:1rem; font-size:0.75rem;">${tag}</span>`).join('')}
                        </div>
                    </div>
                </div>
                
                <div class="match-actions">
                    <button class="btn-circle btn-reject" onclick="handleMatch(false)"><i class="fa-solid fa-xmark"></i></button>
                    <button class="btn-circle btn-accept" onclick="handleMatch(true)"><i class="fa-solid fa-heart"></i></button>
                </div>
                
                ${getBottomNav('match')}
            </div>
        `;
    },
    chatlist: () => `
        <div class="view">
            <div class="top-bar" style="margin-bottom: 1rem; padding: 0;">
                <div class="top-bar-title">채팅 목록</div>
            </div>
            
            ${state.activeChats.length === 0 ? `
                <div style="text-align:center; margin-top:3rem; color:var(--color-text-muted);">
                    <i class="fa-solid fa-comment-dots" style="font-size:3rem; margin-bottom:1rem; opacity:0.5;"></i>
                    <p>아직 수락한 밥약 매칭이 없습니다.<br>매칭 탭에서 선배들을 만나보세요!</p>
                </div>
            ` : state.activeChats.map(chat => {
                const lastMsg = chat.messages.length > 0 ? chat.messages[chat.messages.length-1].text : '매칭이 성사되었습니다. 인사를 건네보세요!';
                return `
                <div style="display:flex; align-items:center; padding:1rem; border-radius:var(--radius-md); background:white; margin-bottom:1rem; box-shadow:var(--shadow-sm); cursor:pointer;" onclick="openChat(${chat.match.id})">
                    <div style="width:50px; height:50px; border-radius:50%; background-color:#ddd; margin-right:1rem; overflow:hidden;">
                        <img src="${chat.match.img}" style="width:100%; height:100%; object-fit:cover;">
                    </div>
                    <div style="flex:1;">
                        <h4 style="margin:0;">${chat.match.name} <span style="font-size:0.75rem; font-weight:normal; color:var(--color-text-muted);">${chat.match.dept}</span></h4>
                        <p style="margin:0; font-size:0.875rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; color:var(--color-text-muted);">${lastMsg}</p>
                    </div>
                    ${chat.mealCompleted ? '<div class="tag" style="padding:0.2rem 0.5rem; font-size:0.7rem; background:var(--color-primary-light); color:var(--color-primary);">밥약완료</div>' : ''}
                </div>
                `;
            }).join('')}

            ${getBottomNav('chatlist')}
        </div>
    `,
    chat: () => {
        const chat = state.activeChats.find(c => c.match.id === state.currentChatId);
        if(!chat) return '';
        
        return `
        <div class="view" style="padding:0; position:relative;">
            <div class="top-bar">
                <i class="fa-solid fa-chevron-left" onclick="navigate('chatlist')" style="cursor:pointer;"></i>
                <div class="top-bar-title">${chat.match.name}</div>
                ${chat.isClosed ? `<div style="width:20px;"></div>` : `<i class="fa-solid fa-calendar-plus" style="cursor:pointer;" onclick="navigate('schedule')"></i>`}
            </div>
            
            ${chat.scheduleConfirmed && !chat.mealCompleted && !chat.isClosed ? `
                <div style="padding: 0.5rem 1rem; background: var(--color-primary-light); display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-size:0.875rem; font-weight:600; color:var(--color-primary);">일정이 확정되었습니다!</span>
                    <button class="btn-success" style="padding:0.4rem 0.8rem; border:none; border-radius:1rem; color:white; font-size:0.75rem; cursor:pointer;" onclick="completeMeal()">밥약 완료하기</button>
                </div>
            ` : ''}

            ${chat.isClosed ? `
                <div style="padding: 0.5rem 1rem; background: #f3f4f6; display:flex; justify-content:center; align-items:center;">
                    <span style="font-size:0.875rem; font-weight:600; color:#4b5563;"><i class="fa-solid fa-circle-check" style="margin-right:0.25rem;"></i> 종료된 밥약입니다</span>
                </div>
            ` : ''}

            <div class="chat-container" style="padding: 1rem; height: calc(100vh - ${chat.scheduleConfirmed && !chat.mealCompleted && !chat.isClosed ? '160px' : chat.isClosed ? '160px' : '120px'}); overflow-y: auto;" id="chatContainer">
                ${chat.messages.map(msg => {
                    if (msg.type.includes('system-msg')) {
                        return `
                            <div class="system-msg">
                                <span>${msg.text}</span>
                            </div>
                        `;
                    }
                    return `
                        <div class="chat-bubble ${msg.type}">
                            <p style="margin:0;">${msg.text}</p>
                        </div>
                    `;
                }).join('')}
                ${state.isTyping ? `
                    <div class="chat-bubble received typing-indicator">
                        <div class="typing-dot"></div>
                        <div class="typing-dot"></div>
                        <div class="typing-dot"></div>
                    </div>
                ` : ''}
            </div>
            
            ${!chat.isClosed ? `
            <div class="emoji-picker" id="emojiPicker">
                <button class="emoji-btn" onclick="sendEmoji('👍')">👍</button>
                <button class="emoji-btn" onclick="sendEmoji('❤️')">❤️</button>
                <button class="emoji-btn" onclick="sendEmoji('😂')">😂</button>
                <button class="emoji-btn" onclick="sendEmoji('🙏')">🙏</button>
                <button class="emoji-btn" onclick="sendEmoji('🎉')">🎉</button>
            </div>

            <div class="chat-input-area" style="position:fixed;">
                <button class="emoji-toggle-btn" onclick="toggleEmojiPicker()"><i class="fa-regular fa-face-smile"></i></button>
                <input type="text" class="chat-input" placeholder="메시지 입력..." id="chatMsg" onkeypress="if(event.key==='Enter') sendMsg()">
                <button class="btn-send" onclick="sendMsg()"><i class="fa-solid fa-paper-plane"></i></button>
            </div>
            ` : `
            <div class="chat-input-area" style="position:fixed; background:#f9fafb; border-top:1px solid #e5e7eb;">
                <input type="text" class="chat-input" placeholder="종료된 대화방입니다." disabled style="background:#f3f4f6; cursor:not-allowed; color:#9ca3af;">
                <button class="btn-send" disabled style="background:#d1d5db; cursor:not-allowed; color:#9ca3af;"><i class="fa-solid fa-paper-plane"></i></button>
            </div>
            `}
        </div>
    `;
    },
    schedule: () => {
        return `
        <div class="view">
            <div class="top-bar">
                <i class="fa-solid fa-chevron-left" onclick="navigate('chat')" style="cursor:pointer;"></i>
                <div class="top-bar-title">일정 조율</div>
                <div style="width:20px;"></div>
            </div>
            
            <div style="margin-top: 1.5rem;">
                <div class="glass-card" style="margin-bottom: 1.5rem;">
                    <h3 style="margin-bottom: 1rem;">가능한 날짜 선택</h3>
                    <input type="date" class="input-field" style="margin-bottom: 1rem;">
                    
                    <h3 style="margin-bottom: 1rem;">시간 설정</h3>
                    <input type="time" class="input-field" style="margin-bottom: 1rem;">
                    
                    <h3 style="margin-bottom: 1rem;">장소 (식당) 직접 입력</h3>
                    <input type="text" id="scheduleRestaurant" class="input-field" placeholder="예: 안암 쌀국수집">
                </div>
                
                <button class="btn btn-primary" id="confirmScheduleBtn" onclick="confirmSchedule()">일정 확정 요청하기</button>
            </div>
        </div>
        `;
    },
    reviewFeed: () => {
        // Aggregate ratings
        const restWithData = state.restaurants.map(rest => {
            const revs = state.reviews.filter(r => r.restaurantId === rest.id);
            const avg = revs.length ? (revs.reduce((a, b) => a + b.rating, 0) / revs.length).toFixed(1) : rest.rating;
            return { ...rest, reviewCount: revs.length, avgRating: avg };
        });

        // Sort by review count
        restWithData.sort((a,b) => b.reviewCount - a.reviewCount);

        return `
        <div class="view">
            <div class="top-bar" style="margin-bottom: 1rem; padding: 0;">
                <div class="top-bar-title">식당 후기 모아보기</div>
            </div>
            
            <p style="margin-bottom: 1.5rem;">KUBAP 선후배들이 직접 다녀온 맛집들의 생생한 후기를 확인하세요.</p>
            
            ${restWithData.map(rest => `
                <div class="restaurant-card" onclick="openRestaurant(${rest.id})">
                    <img src="${rest.img}" class="restaurant-img">
                    <div style="flex:1;">
                        <h3 style="margin-bottom:0.25rem;">${rest.name}</h3>
                        <div style="color:var(--color-text-muted); font-size:0.875rem; margin-bottom:0.5rem;">${rest.category}</div>
                        <div style="display:flex; align-items:center; gap:0.5rem; font-size:0.875rem;">
                            <span style="color:#fbbf24;"><i class="fa-solid fa-star"></i> ${rest.avgRating}</span>
                            <span style="color:var(--color-text-muted);">후기 ${rest.reviewCount}개</span>
                        </div>
                    </div>
                </div>
            `).join('')}

            ${getBottomNav('review')}
        </div>
        `;
    },
    restaurantDetail: () => {
        const restId = state.viewParams.restaurantId;
        const rest = state.restaurants.find(r => r.id === restId);
        const revs = state.reviews.filter(r => r.restaurantId === restId);
        const avg = revs.length ? (revs.reduce((a, b) => a + b.rating, 0) / revs.length).toFixed(1) : rest.rating;

        return `
        <div class="view">
            <div class="top-bar" style="padding: 0 0 1rem 0;">
                <i class="fa-solid fa-chevron-left" onclick="navigate('reviewFeed')" style="cursor:pointer;"></i>
                <div class="top-bar-title">${rest.name}</div>
                <div style="width:20px;"></div>
            </div>
            
            <div style="text-align:center; margin-bottom:2rem;">
                <img src="${rest.img}" style="width:100%; height:200px; object-fit:cover; border-radius:var(--radius-lg); margin-bottom:1rem;">
                <h2>${rest.name}</h2>
                <div style="color:#fbbf24; font-size:1.25rem;"><i class="fa-solid fa-star"></i> ${avg} <span style="color:var(--color-text-muted); font-size:1rem;">(${revs.length}개의 리뷰)</span></div>
            </div>

            <h3 style="margin-bottom:1rem;">KUBAP 리뷰</h3>
            
            ${revs.length === 0 ? '<p>아직 리뷰가 없습니다.</p>' : revs.map(rev => `
                <div class="review-item">
                    <div class="review-header">
                        <div class="review-author">
                            <img src="${rev.avatar}">
                            <div>
                                <div style="font-weight:600; font-size:0.875rem;">${rev.author}</div>
                                <div style="color:var(--color-text-muted); font-size:0.75rem;">${rev.date}</div>
                            </div>
                        </div>
                        <div style="color:#fbbf24; font-size:0.875rem;">
                            ${getStarHtml(rev.rating)}
                        </div>
                    </div>
                    ${rev.photo ? `<img src="${rev.photo}" style="width:100%; height:150px; object-fit:cover; border-radius:var(--radius-md); margin-bottom:0.5rem;">` : ''}
                    <p style="font-size:0.875rem; color:var(--color-text);">${rev.text}</p>
                </div>
            `).join('')}

            <br><br>
        </div>
        `;
    },
    writeReview: () => {
        const chat = state.activeChats.find(c => c.match.id === state.currentChatId);
        
        return `
        <div class="view">
            <div class="top-bar" style="margin-bottom: 1rem; padding: 0;">
                <i class="fa-solid fa-chevron-left" onclick="navigate('chat')" style="cursor:pointer;"></i>
                <div class="top-bar-title">음식점 후기 작성</div>
                <div style="width:20px;"></div>
            </div>
            
            <div class="glass-card">
                <div style="text-align:center; margin-bottom: 1.5rem;">
                    <h2 style="margin-bottom:0.5rem; font-size:1.25rem;">${chat.match.name} 선배님과 함께 간<br>식당은 어떠셨나요?</h2>
                    <p style="font-size:0.875rem;">작성한 리뷰는 KUBAP 모아보기에 등록됩니다.</p>
                </div>
                
                <div class="input-group">
                    <label class="input-label">식당 이름 (직접 입력)</label>
                    <input type="text" id="reviewRestaurantName" class="input-field" placeholder="다녀오신 식당 이름을 정확히 적어주세요">
                </div>

                <div class="input-group">
                    <label class="input-label">식당 종류 (카테고리)</label>
                    <select id="reviewRestaurantCategory" class="input-field" style="background-color: white; border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: 0.75rem; width: 100%; box-sizing: border-box; font-size: 0.9rem;">
                        <option value="한식">한식</option>
                        <option value="중식">중식</option>
                        <option value="일식">일식</option>
                        <option value="양식">양식</option>
                        <option value="아시안">아시안</option>
                        <option value="카페/디저트">카페/디저트</option>
                        <option value="기타">기타</option>
                    </select>
                </div>

                <div class="star-rating" id="stars" style="margin-bottom:0.5rem;">
                    <i class="fa-regular fa-star" onclick="setStars(event, 1)" onmousemove="hoverStars(event, 1)" onmouseleave="resetStars()"></i>
                    <i class="fa-regular fa-star" onclick="setStars(event, 2)" onmousemove="hoverStars(event, 2)" onmouseleave="resetStars()"></i>
                    <i class="fa-regular fa-star" onclick="setStars(event, 3)" onmousemove="hoverStars(event, 3)" onmouseleave="resetStars()"></i>
                    <i class="fa-regular fa-star" onclick="setStars(event, 4)" onmousemove="hoverStars(event, 4)" onmouseleave="resetStars()"></i>
                    <i class="fa-regular fa-star" onclick="setStars(event, 5)" onmousemove="hoverStars(event, 5)" onmouseleave="resetStars()"></i>
                </div>
                <div id="starValueText" style="text-align:center; font-weight:bold; margin-bottom:1.5rem; color:var(--color-primary);">5.0 점</div>
                
                <div class="input-group">
                    <label class="input-label">식당 사진 첨부 (선택)</label>
                    <div id="photoUploadUI" style="border: 2px dashed var(--color-border); border-radius: var(--radius-md); padding: 1rem; text-align:center; cursor:pointer;" onclick="document.getElementById('photoUpload').click()">
                        <i class="fa-solid fa-camera" style="font-size:1.5rem; color:var(--color-text-muted); margin-bottom:0.5rem;"></i>
                        <p style="font-size:0.875rem;">사진을 업로드하려면 클릭하세요</p>
                    </div>
                    <input type="file" id="photoUpload" accept="image/*" style="display:none;" onchange="handleReviewPhoto(this)">
                </div>

                <div class="input-group">
                    <label class="input-label">식당 리뷰</label>
                    <textarea class="input-field" id="reviewText" rows="4" placeholder="맛, 분위기, 가성비 등을 자유롭게 남겨주세요."></textarea>
                </div>
                
                <button class="btn btn-primary" onclick="submitReview()">후기 등록 완료</button>
            </div>
        </div>
        `;
    },
    myReviews: () => {
        const myRevs = state.reviews.filter(r => r.author === '나');
        return `
        <div class="view">
            <div class="top-bar" style="margin-bottom: 1rem; padding: 0;">
                <i class="fa-solid fa-chevron-left" onclick="navigate('mypage')" style="cursor:pointer;"></i>
                <div class="top-bar-title">내가 작성한 후기</div>
                <div style="width:20px;"></div>
            </div>

            ${myRevs.length === 0 ? '<p style="text-align:center; margin-top:3rem;">아직 작성한 식당 후기가 없습니다.</p>' : myRevs.map(rev => {
                const rest = state.restaurants.find(r => r.id === rev.restaurantId);
                return `
                <div class="review-item" style="cursor:pointer;" onclick="openRestaurant(${rest.id})">
                    <div style="font-weight:700; margin-bottom:0.5rem;">${rest ? rest.name : '알 수 없는 식당'}</div>
                    <div class="review-header">
                        <div style="color:#fbbf24; font-size:0.875rem;">
                            ${getStarHtml(rev.rating)}
                        </div>
                        <div style="color:var(--color-text-muted); font-size:0.75rem;">${rev.date}</div>
                    </div>
                    ${rev.photo ? `<img src="${rev.photo}" style="width:100%; height:100px; object-fit:cover; border-radius:var(--radius-md); margin-bottom:0.5rem;">` : ''}
                    <p style="font-size:0.875rem; color:var(--color-text); margin:0;">${rev.text}</p>
                </div>
                `
            }).join('')}
        </div>
        `;
    },
    mypage: () => `
        <div class="view">
            <div class="top-bar" style="margin-bottom: 1rem; padding: 0;">
                <div class="top-bar-title">마이페이지</div>
            </div>
            
            <div class="glass-card" style="text-align:center; padding: 2rem 1.5rem; margin-bottom: 1.5rem;">
                <img src="${state.user.avatar || 'https://via.placeholder.com/100'}" style="width:100px; height:100px; border-radius:50%; border:3px solid var(--color-primary); margin-bottom:1rem; background:white; object-fit:cover;">
                <h2 style="margin-bottom:0.25rem;">익명의 고대생</h2>
                <p style="margin-bottom:1rem;">${state.user.role} | ${state.user.tendency}</p>
                
                <div class="tag-group" style="justify-content:center; margin-bottom:1.5rem;">
                    ${state.user.tags.map(tag => `<span class="tag selected">${tag}</span>`).join('')}
                </div>
                
                <button class="btn btn-outline" onclick="navigate('profile')">프로필 수정하기</button>
            </div>
            
            <div style="margin-top:1.5rem;">
                <div style="padding:1rem; border-bottom:1px solid var(--color-border); display:flex; justify-content:space-between; align-items:center; cursor:pointer;" onclick="navigate('myReviews')">
                    <span style="font-weight:600;"><i class="fa-solid fa-pen-to-square" style="color:var(--color-primary); margin-right:0.5rem;"></i>내가 작성한 식당 후기 보기</span>
                    <i class="fa-solid fa-chevron-right" style="color:var(--color-text-muted);"></i>
                </div>
                <div style="padding:1rem; border-bottom:1px solid var(--color-border); display:flex; justify-content:space-between; align-items:center; cursor:pointer;" onclick="alert('로그아웃 되었습니다.'); navigate('landing');">
                    <span style="font-weight:600; color:var(--color-text-muted);">로그아웃</span>
                </div>
            </div>

            ${getBottomNav('mypage')}
        </div>
    `
};

function getBottomNav(active) {
    return `
        <div class="bottom-nav">
            <div class="nav-item ${active === 'match' ? 'active' : ''}" onclick="navigate('match')">
                <i class="fa-solid fa-house"></i>
                <span>홈</span>
            </div>
            <div class="nav-item ${active === 'chatlist' ? 'active' : ''}" onclick="navigate('chatlist')">
                <i class="fa-solid fa-message"></i>
                <span>채팅</span>
                ${state.activeChats.length > 0 ? `<div style="position:absolute; top:8px; right:28%; width:8px; height:8px; background:var(--color-secondary); border-radius:50%;"></div>` : ''}
            </div>
            <div class="nav-item ${active === 'review' ? 'active' : ''}" onclick="navigate('reviewFeed')">
                <i class="fa-solid fa-utensils"></i>
                <span>식당후기</span>
            </div>
            <div class="nav-item ${active === 'mypage' ? 'active' : ''}" onclick="navigate('mypage')">
                <i class="fa-solid fa-user"></i>
                <span>마이</span>
            </div>
        </div>
    `;
}

function navigate(viewName) {
    state.currentView = viewName;
    render();
}

function openRestaurant(id) {
    state.viewParams.restaurantId = id;
    navigate('restaurantDetail');
}

function render() {
    const app = document.getElementById('app');
    app.innerHTML = views[state.currentView]();
    if(state.currentView === 'chat') {
        scrollToBottom();
    }
    
    // 홈(매칭) 뷰이고 밥약 제안이 살아있다면 1.5초 후 배너 팝업
    if(state.currentView === 'match' && state.incomingRequest.active) {
        setTimeout(() => {
            if(state.currentView === 'match') {
                showIncomingNotification();
            }
        }, 1500);
    }
}

// Logic
function handleProfilePhoto(input) {
    if(input.files && input.files[0]) {
        const url = URL.createObjectURL(input.files[0]);
        state.user.avatar = url;
        render();
    }
}

function validateProfile() {
    const mbtiInput = document.getElementById('mbtiInput');
    const studentIdInput = document.getElementById('studentIdInput');
    
    if(mbtiInput) state.user.mbti = mbtiInput.value.trim().toUpperCase();
    if(studentIdInput) state.user.studentId = studentIdInput.value.trim();

    if(!state.user.avatar) {
        alert('프로필 사진을 등록해주세요!');
        return;
    }
    if(!state.user.studentId || state.user.studentId.length < 2) {
        alert('학번(2자리 숫자)을 입력해주세요!');
        return;
    }
    if(!state.user.role) {
        alert('역할을 선택해주세요!');
        return;
    }
    if(!state.user.tendency) {
        alert('밥약 성향을 선택해주세요!');
        return;
    }

    const mbtiRegex = /^[E|I][N|S][F|T][P|J]$/;
    if(!state.user.mbti) {
        alert('MBTI를 입력해주세요!');
        return;
    }
    if(!mbtiRegex.test(state.user.mbti)) {
        alert('올바른 MBTI 형식(E/I, N/S, F/T, P/J 조합의 대문자 4글자)이 아닙니다. 다시 입력해주세요! (예: ENFP, ISTJ)');
        return;
    }

    if(state.user.tags.length === 0) {
        alert('관심사 태그를 최소 1개 이상 선택하거나 입력해주세요!');
        return;
    }
    
    navigate('match');
}

function toggleTag(element, type) {
    const group = element.parentElement;
    Array.from(group.children).forEach(child => child.classList.remove('selected'));
    element.classList.add('selected');
    
    if(type === 'tendency') {
        state.user.tendency = element.innerText;
    } else if(type === 'role') {
        state.user.role = element.innerText;
    }
}

function toggleMultiTag(element) {
    element.classList.toggle('selected');
    const tagText = element.innerText;
    if(element.classList.contains('selected')) {
        if(!state.user.tags.includes(tagText)) state.user.tags.push(tagText);
    } else {
        state.user.tags = state.user.tags.filter(t => t !== tagText);
    }
}

function handleCustomTag(e) {
    if(e.key === 'Enter' && e.target.value.trim() !== '') {
        const val = e.target.value.trim();
        const tagHtml = `<div class="tag selected" onclick="toggleMultiTag(this)">${val}</div>`;
        e.target.parentElement.insertAdjacentHTML('beforebegin', tagHtml);
        state.user.tags.push(val);
        e.target.value = '';
    }
}

function handleNotification() {
    if(state.incomingRequest.active) {
        showIncomingNotification();
    } else {
        alert('새로운 알림이 없습니다.');
    }
}

function showIncomingNotification() {
    if (!state.incomingRequest.active) return;
    
    // 이미 알림 배너가 띄워져 있다면 무시
    if (document.getElementById('incomingNotificationBanner')) return;
    
    const bannerHtml = `
        <div id="incomingNotificationBanner" class="incoming-banner">
            <div style="display:flex; align-items:center; gap:0.75rem;">
                <img src="${state.incomingRequest.match.img}" style="width:45px; height:45px; border-radius:50%; object-fit:cover; border:2px solid var(--color-primary);">
                <div style="flex:1;">
                    <div style="font-weight:700; font-size:0.875rem; color:var(--color-primary);">새로운 밥약 제안!</div>
                    <div style="font-size:0.75rem; color:var(--color-text-muted); margin-top:0.25rem;">${state.incomingRequest.match.name} 선배님이 밥약을 신청했습니다.</div>
                </div>
            </div>
            <div style="display:flex; gap:0.5rem; margin-top:1rem; justify-content:flex-end;">
                <button class="btn btn-outline" style="padding:0.3rem 0.8rem; font-size:0.75rem; border-color:#ccc; height:auto; width:auto; margin:0;" onclick="rejectIncomingRequest()">거절</button>
                <button class="btn btn-primary" style="padding:0.3rem 0.8rem; font-size:0.75rem; height:auto; width:auto; margin:0;" onclick="acceptIncomingRequest()">수락하기</button>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', bannerHtml);
    
    // 0.1초 뒤에 활성화 클래스를 주어 슬라이드 다운 애니메이션 적용
    setTimeout(() => {
        const banner = document.getElementById('incomingNotificationBanner');
        if (banner) banner.classList.add('show');
    }, 100);
}

function acceptIncomingRequest() {
    const banner = document.getElementById('incomingNotificationBanner');
    if (banner) {
        banner.classList.remove('show');
        setTimeout(() => banner.remove(), 400);
    }
    
    state.incomingRequest.active = false;
    state.activeChats.unshift({
        match: state.incomingRequest.match,
        messages: [{ sender: state.incomingRequest.match.name, text: '안녕하세요! 프로필 보고 연락드렸어요. 시간 되실 때 밥 한번 같이 먹어요 😊', type: 'received' }],
        scheduleConfirmed: false,
        mealCompleted: false
    });
    alert('밥약 제안을 수락했습니다! 채팅방이 생성되었습니다.');
    
    // 수락 후 생성된 해당 채팅방으로 바로 이동
    state.currentChatId = state.incomingRequest.match.id;
    navigate('chat');
}

function rejectIncomingRequest() {
    const banner = document.getElementById('incomingNotificationBanner');
    if (banner) {
        banner.classList.remove('show');
        setTimeout(() => banner.remove(), 400);
    }
    state.incomingRequest.active = false;
    alert('밥약 제안을 거절했습니다.');
    render();
}

function handleMatch(accepted) {
    if(accepted) {
        alert('상대방의 수락을 기다리고 있습니다...');
        const match = state.matches[state.currentMatchIndex];
        
        setTimeout(() => {
            alert(`${match.name} 선배님이 매칭을 수락했습니다! 채팅방이 열렸습니다.`);
            state.activeChats.push({
                match: match,
                messages: [{ sender: match.name, text: '매칭이 수락되었습니다. 인사를 건네보세요!', type: 'received' }],
                scheduleConfirmed: false,
                mealCompleted: false
            });
            if(state.currentView === 'chatlist') render();
        }, 2500);
    }
    state.currentMatchIndex++;
    render();
}

function openChat(id) {
    state.currentChatId = id;
    navigate('chat');
}

function sendMsg() {
    const input = document.getElementById('chatMsg');
    if(!input || input.value.trim() === '') return;
    
    const text = input.value;
    const chat = state.activeChats.find(c => c.match.id === state.currentChatId);
    
    chat.messages.push({ sender: 'me', text: text, type: 'sent' });
    input.value = '';
    document.getElementById('emojiPicker').classList.remove('show');
    render();

    state.isTyping = true;
    render();
    
    setTimeout(() => {
        state.isTyping = false;
        let reply = aiResponses[Math.floor(Math.random() * aiResponses.length)];
        
        if(text.includes('안녕하세요') || text.includes('안녕')) {
            reply = "안녕하세요! 매칭돼서 반가워요 ㅎㅎ";
        } else if(text.includes('정해') || text.includes('시간') || text.includes('장소') || text.includes('알겠습니다') || text.includes('확정')) {
            reply = "좋습니다! 그럼 그때 뵙겠습니다!! 😆";
            if(!chat.scheduleConfirmed) {
                setTimeout(() => alert('💡 선배님과 장소가 확정된 것 같다면 우측 상단 캘린더 아이콘을 눌러 일정을 조율해보세요!'), 1000);
            }
        } else if(text.includes('언제')) {
            reply = "저는 이번주 목요일이나 금요일 저녁이 좋은데 언제가 편하세요?";
        }

        chat.messages.push({ sender: chat.match.name, text: reply, type: 'received' });
        render();
    }, 1500);
}

function toggleEmojiPicker() {
    document.getElementById('emojiPicker').classList.toggle('show');
}

function sendEmoji(emoji) {
    const input = document.getElementById('chatMsg');
    input.value += emoji;
    document.getElementById('emojiPicker').classList.remove('show');
    input.focus();
}

function confirmSchedule() {
    const input = document.getElementById('scheduleRestaurant');
    if(!input || input.value.trim() === '') {
        alert('장소(식당) 이름을 입력해주세요.');
        return;
    }
    
    const btn = document.getElementById('confirmScheduleBtn');
    if(btn) {
        btn.innerText = '상대방 수락 대기중...';
        btn.style.opacity = '0.7';
    }
    setTimeout(() => {
        const chat = state.activeChats.find(c => c.match.id === state.currentChatId);
        chat.scheduleConfirmed = true;
        alert(`${chat.match.name} 선배님이 일정을 수락하여 최종 확정되었습니다!\n(식사 후 채팅방 상단 버튼을 눌러 음식점 후기를 남길 수 있습니다)`);
        navigate('chat');
    }, 2000);
}

function completeMeal() {
    if(confirm('실제 식사를 완료하셨나요? 밥약을 완료 처리하면 우리가 간 음식점의 후기를 등록할 수 있습니다.')) {
        const chat = state.activeChats.find(c => c.match.id === state.currentChatId);
        chat.mealCompleted = true;
        navigate('writeReview');
    }
}

// For Review Stars
let currentRating = 5;

function getStarHtml(rating) {
    let html = '';
    for(let i=1; i<=5; i++) {
        if(rating >= i) {
            html += '<i class="fa-solid fa-star"></i>';
        } else if(rating >= i - 0.5) {
            html += '<i class="fa-solid fa-star-half-stroke"></i>';
        } else {
            html += '<i class="fa-regular fa-star"></i>';
        }
    }
    return html;
}

function setStars(e, rating) {
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const isHalf = x < rect.width / 2;
    currentRating = isHalf ? rating - 0.5 : rating;
    drawStars(currentRating);
}

function hoverStars(e, rating) {
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const isHalf = x < rect.width / 2;
    const hoverVal = isHalf ? rating - 0.5 : rating;
    drawStars(hoverVal);
}

function resetStars() {
    drawStars(currentRating);
}

function drawStars(rating) {
    const stars = document.getElementById('stars');
    if(!stars) return;
    const children = stars.children;
    const starText = document.getElementById('starValueText');
    if(starText) starText.innerText = rating.toFixed(1) + ' 점';
    
    for(let i=1; i<=5; i++) {
        const star = children[i-1];
        if(!star) continue;
        
        star.className = '';
        if(rating >= i) {
            star.className = 'fa-solid fa-star';
        } else if(rating >= i - 0.5) {
            star.className = 'fa-solid fa-star-half-stroke';
        } else {
            star.className = 'fa-regular fa-star';
        }
    }
}

let tempPhotoUrl = null;
function handleReviewPhoto(input) {
    if(input.files && input.files[0]) {
        // Create an object URL from the uploaded file
        tempPhotoUrl = URL.createObjectURL(input.files[0]);
        const ui = document.getElementById('photoUploadUI');
        ui.innerHTML = `<img src="${tempPhotoUrl}" style="width:100%; height:150px; object-fit:cover; border-radius:var(--radius-md);">`;
    }
}

function submitReview() {
    const nameInput = document.getElementById('reviewRestaurantName');
    const textInput = document.getElementById('reviewText');
    const categorySelect = document.getElementById('reviewRestaurantCategory');
    const category = categorySelect ? categorySelect.value : '한식';
    
    if(!nameInput || nameInput.value.trim() === '') {
        alert('방문하신 식당 이름을 입력해주세요!');
        return;
    }
    if(!textInput || textInput.value.trim() === '') {
        alert('식당 리뷰 내용을 작성해주세요!');
        return;
    }
    
    const restName = nameInput.value.trim();
    let rest = state.restaurants.find(r => r.name === restName);
    
    // If restaurant doesn't exist, create it dynamically
    if(!rest) {
        rest = {
            id: Date.now(),
            name: restName,
            rating: currentRating,
            category: category,
            img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' // Generic food image
        };
        state.restaurants.unshift(rest);
    } else {
        rest.category = category; // Update category if restaurant exists
    }
    
    // Add to state
    state.reviews.unshift({
        id: Date.now() + 1,
        restaurantId: rest.id,
        author: '나',
        avatar: state.user.avatar || 'https://via.placeholder.com/100',
        rating: currentRating,
        text: textInput.value,
        photo: tempPhotoUrl,
        date: new Date().toISOString().split('T')[0]
    });
    
    // Reset temp values
    tempPhotoUrl = null;
    currentRating = 5;
    
    const chat = state.activeChats.find(c => c.match.id === state.currentChatId);
    if(chat) {
        chat.mealCompleted = true;
        chat.isClosed = true;
        chat.messages.push({
            sender: 'system',
            text: '🎉 이 밥약은 종료되었습니다. 후기 작성이 완료되었습니다.',
            type: 'received system-msg'
        });
    }
    
    alert('음식점 후기가 성공적으로 등록되어 피드에 추가되었습니다!');
    
    // Redirect to restaurant detail view
    state.viewParams.restaurantId = rest.id;
    navigate('restaurantDetail');
}

function scrollToBottom() {
    const container = document.getElementById('chatContainer');
    if(container) container.scrollTop = container.scrollHeight;
}

// Auth Logic
function sendAuthCode() {
    const emailInput = document.getElementById('emailInput');
    if(!emailInput || emailInput.value.trim() === '') {
        alert('이메일 아이디를 입력해주세요.');
        return;
    }
    state.authCode = Math.floor(100000 + Math.random() * 900000).toString();
    alert(`인증번호 [${state.authCode}] 가 발송되었습니다.\n\n(※ 서버 연동 전이므로 이 알림창이 실제 이메일을 대신합니다. 실제 서비스 시 메일로 전송됩니다.)`);
}

function verifyAuthCode() {
    const authCodeInput = document.getElementById('authCodeInput');
    if(!state.authCode) {
        alert('먼저 인증번호를 받아주세요.');
        return;
    }
    if(!authCodeInput || authCodeInput.value.trim() === '') {
        alert('인증번호를 입력해주세요.');
        return;
    }
    
    if(authCodeInput.value.trim() === state.authCode) {
        alert('인증이 완료되었습니다!');
        navigate('profile');
    } else {
        alert('인증번호가 일치하지 않습니다. 올바른 번호를 입력하지 않으면 가입할 수 없습니다!');
        authCodeInput.value = '';
    }
}

// Initialize
window.onload = () => {
    render();
};
