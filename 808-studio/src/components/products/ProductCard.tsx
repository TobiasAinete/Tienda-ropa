import { motion } from 'framer-motion'
import { Heart, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/store/cartStore'

interface Product {
  id: string
  name: string
  price: number
  image: string
  description: string
  category: string
  sizes: string[]
  colors: string[]
  inStock: boolean
  featured: boolean
}

interface ProductCardProps {
  product: Product
  index?: number
}

const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  const { addItem } = useCartStore()

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden rounded-t-lg">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
          whileHover={{ scale: 1.05 }}
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
        
        {/* Quick Actions */}
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col space-y-2">
          <Button
            variant="ghost"
            size="icon"
            className="bg-white/90 hover:bg-white"
          >
            <Heart className="h-4 w-4" />
          </Button>
        </div>

        {/* Stock Badge */}
        {!product.inStock && (
          <div className="absolute top-4 left-4 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
            Out of Stock
          </div>
        )}

        {/* Featured Badge */}
        {product.featured && (
          <div className="absolute top-4 left-4 bg-yellow-500 text-white px-2 py-1 rounded text-xs font-medium">
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="space-y-2">
          <h3 className="font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-600 line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-gray-900">
              ${product.price}
            </span>
            <span className="text-xs text-gray-500 capitalize">
              {product.category}
            </span>
          </div>
        </div>

        {/* Add to Cart Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-4"
        >
          <Button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="w-full group/btn"
            size="sm"
          >
            <ShoppingCart className="h-4 w-4 mr-2 group-hover/btn:scale-110 transition-transform" />
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </Button>
        </motion.div>

        {/* Size and Color Info */}
        <div className="mt-3 flex flex-wrap gap-1">
          {product.sizes.slice(0, 3).map((size) => (
            <span
              key={size}
              className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
            >
              {size}
            </span>
          ))}
          {product.sizes.length > 3 && (
            <span className="text-xs text-gray-500">
              +{product.sizes.length - 3} more
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default ProductCard
