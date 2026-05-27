import React, { useState } from 'react'
import plus from '../assets/plus.svg'
import IngredientsList from '../components/IngredientsList'
import axios from '../helpers/axios.js'
import { useNavigate } from 'react-router-dom'
import { toast, Bounce } from 'react-toastify'
import { useParams } from 'react-router-dom'
import { useEffect } from 'react'

export default function CreateRecipe() {
  let { id } = useParams()
  let navigate = useNavigate()
  let [errors, setErrors] = useState({})
  let [title, setTitle] = useState('')
  let [loading, setLoading] = useState(false)
  let [description, setDescription] = useState('')
  let [ingredients, setIngredients] = useState([])
  let [newIngredient, setNewIngredient] = useState('')
  let [photo, setPhoto] = useState(null)
  let [photoPreview, setPhotoPreview] = useState(null)

  let handleAddIngredient = () => {
    setIngredients([newIngredient, ...ingredients])
    setNewIngredient('')
  }
  let handleForm = async (e) => {
    try {
      e.preventDefault()
      setLoading(true)
      let recipeData = {
        title,
        description,
        ingredients
      }
      let response;
      if (id) {
        response = await axios.put(`api/recipes/${id}`, recipeData)
      } else {
        response = await axios.post('api/recipes', recipeData)
      }

      if (photo) {
        let fileData = new FormData()
        fileData.set('photo', photo)
        await axios.post(`api/recipes/${response.data._id}/upload`, fileData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        })
      }

      if (response.status === 200) {
        navigate('/')
        toast(id ? 'Recipe updated successfully' : 'Recipe created successfully', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });
      }
    } catch (error) {
      setLoading(false)
      setErrors(error.response?.data?.errors || {})
      toast.warn(id ? 'Failed to update recipe' : 'Failed to create recipe', {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let editForm = async () => {
      if (id) {
        let response = await axios.get(`api/recipes/${id}`)
        if (response.status === 200) {
          setTitle(response.data.title)
          setDescription(response.data.description)
          setIngredients(response.data.ingredients)
          setPhotoPreview(import.meta.env.VITE_API_URL + response.data.photo)
        }
      }
    }
    editForm()
  }, [id])

  let handlePhotoChange = (e) => {
    let file = e.target.files[0]
    setPhoto(file)
    let reader = new FileReader()
    reader.onload = (e) => {
      setPhotoPreview(e.target.result)
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className='mx-auto max-w-2xl space-y-4'>
      <h1 className='text-2xl font-bold text-blue-300'>{id ? 'Edit Recipe' : 'Create Recipe'}</h1>
      <div className='space-y-4 rounded-md bg-gray-500 p-4'>
        <form className='space-y-4' onSubmit={handleForm}>
          <div className='space-y-2'>
            <input type="file" name="photo" onChange={handlePhotoChange} />
            {photoPreview && <img src={photoPreview} alt="Photo Preview" className='w-24 h-24 object-cover rounded-md object-center mx-auto' />}
            <p className='text-sm text-gray-300'>Title</p>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              type='text'
              name='title'
              placeholder='Recipe title'
              className='w-full rounded-md bg-gray-200 px-3 py-2 text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400'
            />
            {errors?.title && <p className='text-red-500 text-sm'>{errors.title.msg}</p>}
          </div>
          <div className='space-y-2'>
            <p className='text-sm text-gray-300'>Description</p>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              name='description'
              placeholder='Describe your recipe'
              rows={4}
              className='w-full resize-y rounded-md bg-gray-200 px-3 py-2 text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400'
            />
            {errors?.description && <p className='text-red-500 text-sm'>{errors.description.msg}</p>}
          </div>
          <div className='space-y-2'>
            <p className='text-sm text-gray-300'>Ingredients</p>
            <div className="flex space-x-2">
              <input
                value={newIngredient}
                onChange={(e) => setNewIngredient(e.target.value)}
                name='ingredients'
                type='text'
                placeholder='One ingredient per line'
                rows={5}
                className='w-full resize-y rounded-md bg-gray-200 px-3 py-2 text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400'
              />
              <img src={plus} alt="plus" className='items-center cursor-pointer' onClick={handleAddIngredient} />
            </div>
            {errors?.ingredients && <p className='text-red-500 text-sm'>{errors.ingredients.msg}</p>}
            <p className='text-xs text-gray-400'>
              Add each ingredient on its own line (you need at least three when saving).
            </p>
            <IngredientsList ingredients={ingredients} />
          </div>

          <button
            type='submit'
            disabled={loading}
            className='flex w-full items-center justify-center gap-2 rounded-md bg-blue-500 px-4 py-2 font-medium text-white transition-colors duration-300 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:cursor-not-allowed disabled:opacity-70'
          >
            {loading && (
              <svg
                className='h-5 w-5 animate-spin text-white'
                xmlns='http://www.w3.org/2000/svg'
                fill='none'
                viewBox='0 0 24 24'
                aria-hidden='true'
              >
                <circle
                  className='opacity-25'
                  cx='12'
                  cy='12'
                  r='10'
                  stroke='currentColor'
                  strokeWidth='4'
                />
                <path
                  className='opacity-75'
                  fill='currentColor'
                  d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                />
              </svg>
            )}
            {loading ? (id ? 'Updating...' : 'Creating...') : (id ? 'Update' : 'Create')}
          </button>
        </form>
      </div>
    </div>
  )
}
