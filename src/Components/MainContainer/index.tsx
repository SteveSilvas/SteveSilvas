export interface IMainContainerProps {
	children: React.ReactNode;
}

const MainContainer: React.FC<IMainContainerProps> = ({ children }) => {
	return (
		<main className="flex w-full flex-1 flex-col items-center pt-16 md:pt-20">
			{children}
		</main>
	);
};

export default MainContainer;
