// 範例圖片資料（可選用）
const samplePhotos = [
	{
		id: 1,
		url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
		title: "美麗山景",
		tag: "風景",
	},
	{
		id: 2,
		url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400",
		title: "美味料理",
		tag: "美食",
	},
];

const tags = ["全部", "風景", "美食", "人物", "其他"];

function App() {
	const { useState } = React;

	// 狀態管理
	const [photos, setPhotos] = useState([]);
	const [inputUrl, setInputUrl] = useState("");
	const [inputTitle, setInputTitle] = useState("");
	const [inputTag, setInputTag] = useState("");
	const [selectedTag, setSelectedTag] = useState("全部");
	const [selectedPhoto, setSelectedPhoto] = useState(null);

	// 新增相片
	const addPhoto = () => {
		if (inputUrl.trim() === "" || inputTitle.trim() === "") {
			alert("請填寫完整的圖片網址和標題！");
			return;
		}

		if (inputTag === "") {
			alert("請選擇標籤！");
			return;
		}

		const newPhoto = {
			id: Date.now(),
			url: inputUrl,
			title: inputTitle,
			tag: inputTag,
		};

		setPhotos([...photos, newPhoto]);
		setInputUrl("");
		setInputTitle("");
		setInputTag("");
	};

	// 刪除相片
	const deletePhoto = (id) => {
		setPhotos(photos.filter((photo) => photo.id !== id));
	};

	// 篩選相片
	const filteredPhotos = photos.filter((photo) => {
		if (selectedTag === "全部") return true;
		return photo.tag === selectedTag;
	});

	// 開啟大圖
	const openModal = (photo) => {
		setSelectedPhoto(photo);
	};

	// 關閉大圖
	const closeModal = () => {
		setSelectedPhoto(null);
	};

	return (
		<div className="container mx-auto max-w-6xl px-4">
			<h1 className="text-4xl font-bold text-center mb-8 text-purple-700">
				📷 圖片相簿管理系統
			</h1>

			{/* 新增相片表單區塊 */}
			<div className="bg-white rounded-lg shadow-md p-6 mb-6">
				<h2 className="text-xl font-semibold mb-4 text-gray-700">新增相片</h2>
				<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
					<input
						type="text"
						value={inputUrl}
						onChange={(e) => setInputUrl(e.target.value)}
						placeholder="圖片網址"
						className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
					/>
					<input
						type="text"
						value={inputTitle}
						onChange={(e) => setInputTitle(e.target.value)}
						placeholder="相片標題"
						className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
					/>
					<select
						value={inputTag}
						onChange={(e) => setInputTag(e.target.value)}
						className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
					>
						<option value="">選擇標籤</option>
						<option value="風景">風景</option>
						<option value="美食">美食</option>
						<option value="人物">人物</option>
						<option value="其他">其他</option>
					</select>
					<button
						onClick={addPhoto}
						className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
					>
						新增相片
					</button>
				</div>
			</div>

			{/* 標籤篩選區塊 */}
			<div className="bg-white rounded-lg shadow-md p-4 mb-6">
				<div className="flex flex-wrap gap-2 justify-center">
					{tags.map((tag) => (
						<button
							key={tag}
							onClick={() => setSelectedTag(tag)}
							className={`px-4 py-2 rounded-lg transition-colors ${
								selectedTag === tag
									? "bg-purple-600 text-white"
									: "bg-gray-200 text-gray-700 hover:bg-gray-300"
							}`}
						>
							{tag}
						</button>
					))}
				</div>
			</div>

			{/* 相片展示區塊 */}
			<div className="bg-white rounded-lg shadow-md p-6">
				<div className="mb-4 text-sm text-gray-600">
					目前相片數量：
					<span className="font-bold text-purple-600">
						{filteredPhotos.length}
					</span>{" "}
					張
				</div>

				{filteredPhotos.length === 0 ? (
					<div className="text-center text-gray-400 py-8">
						{selectedTag === "全部"
							? "目前沒有相片，趕快新增一張吧！"
							: `目前沒有「${selectedTag}」類別的相片`}
					</div>
				) : (
					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
						{filteredPhotos.map((photo) => (
							<div
								key={photo.id}
								className="photo-card bg-white rounded-lg shadow-md overflow-hidden cursor-pointer"
							>
								<img
									src={photo.url}
									alt={photo.title}
									onClick={() => openModal(photo)}
									className="w-full h-48 object-cover"
								/>
								<div className="p-3">
									<h3 className="font-semibold text-gray-800 mb-1">
										{photo.title}
									</h3>
									<div className="flex justify-between items-center">
										<span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
											{photo.tag}
										</span>
										<button
											onClick={() => deletePhoto(photo.id)}
											className="text-xs bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition-colors"
										>
											刪除
										</button>
									</div>
								</div>
							</div>
						))}
					</div>
				)}
			</div>

			{/* Modal 大圖顯示區塊 */}
			{selectedPhoto && (
				<div className="modal-overlay" onClick={closeModal}>
					<div className="modal-content" onClick={(e) => e.stopPropagation()}>
						<img
							src={selectedPhoto.url}
							alt={selectedPhoto.title}
							className="rounded-lg"
						/>
						<div className="bg-white p-4 mt-2 rounded-lg text-center">
							<h3 className="text-xl font-bold text-gray-800">
								{selectedPhoto.title}
							</h3>
							<span className="text-sm bg-purple-100 text-purple-700 px-3 py-1 rounded inline-block mt-2">
								{selectedPhoto.tag}
							</span>
							<button
								onClick={closeModal}
								className="mt-4 px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors block mx-auto"
							>
								關閉
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}

const root = ReactDOM.createRoot(document.getElementById("app"));
root.render(<App />);
