import CategoryFilter from '../component/CategoryFilter';
import ProductsView from '../component/ProductView';

export default function ProductsPage() {
  return (
    <div className="w-full flex justify-center bg-white py-[40px]">
      <div className="container flex items-start">
        <CategoryFilter />
        <ProductsView />
      </div>
    </div>
  );
}