import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import type { Hero } from '../types/Hero';

// --- Définition des règles de validation ---
const validationSchema = Yup.object({
  nom: Yup.string().required('Le nom est requis'),
  alias: Yup.string().required('L\'alias est requis'),
  univers: Yup.string().oneOf(['Marvel', 'DC', 'Autre'], 'Univers invalide').required('L\'univers est requis'),
  description: Yup.string().required('La description est requise'),
  pouvoirs: Yup.string().required('Les pouvoirs sont requis (séparés par des virgules)'),
  image: Yup.mixed().nullable()
});

// --- Types pour les Props ---
interface HeroFormProps {
  // On met 'pouvoirs' ET 'image' avant de les rajouter
  initialValues: Omit<Hero, '_id' | 'createdAt' | 'updatedAt' | 'pouvoirs' | 'image'> 
                 & { pouvoirs: string, image: any };
  onSubmit: (values: FormData) => void;
  isEditMode: boolean; 
}


const HeroForm: React.FC<HeroFormProps> = ({ initialValues, onSubmit, isEditMode }) => {
  const [imagePreview, setImagePreview] = useState<string | null>(
    isEditMode ? initialValues.image : null
  );

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, setFieldValue: (field: string, value: any) => void) => {
    const file = e.currentTarget.files?.[0];
    if (file) {
      setFieldValue('image', file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (values: any) => {
    const formData = new FormData();
    formData.append('nom', values.nom);
    formData.append('alias', values.alias);
    formData.append('univers', values.univers);
    formData.append('description', values.description);
    formData.append('origine', values.origine);
    formData.append('premiereApparition', values.premiereApparition);

    const pouvoirsArray = values.pouvoirs.split(',').map((p: string) => p.trim());
    formData.append('pouvoirs', JSON.stringify(pouvoirsArray));

    if (values.image && typeof values.image !== 'string') {
      formData.append('image', values.image);
    }
    
    onSubmit(formData);
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
      enableReinitialize 
    >
      {({ setFieldValue }) => (
        <Form style={{ maxWidth: '600px', margin: '2rem auto', padding: '1rem' }}>
          
          <div style={{ marginBottom: '1rem' }}>
            <label>Nom:</label>
            <Field name="nom" type="text" style={fieldStyle} />
            {/* --- CORRECTION 1 --- */}
            <ErrorMessage name="nom">
              {msg => <div style={errorStyle}>{msg}</div>}
            </ErrorMessage>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label>Alias:</label>
            <Field name="alias" type="text" style={fieldStyle} />
            {/* --- CORRECTION 2 --- */}
            <ErrorMessage name="alias">
              {msg => <div style={errorStyle}>{msg}</div>}
            </ErrorMessage>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label>Univers:</label>
            <Field name="univers" as="select" style={fieldStyle}>
              <option value="">Sélectionner...</option>
              <option value="Marvel">Marvel</option>
              <option value="DC">DC</option>
              <option value="Autre">Autre</option>
            </Field>
            {/* --- CORRECTION 3 --- */}
            <ErrorMessage name="univers">
              {msg => <div style={errorStyle}>{msg}</div>}
            </ErrorMessage>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label>Description:</label>
            <Field name="description" as="textarea" style={fieldStyle} />
            {/* --- CORRECTION 4 --- */}
            <ErrorMessage name="description">
              {msg => <div style={errorStyle}>{msg}</div>}
            </ErrorMessage>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label>Pouvoirs (séparés par virgule):</label>
            <Field name="pouvoirs" type="text" style={fieldStyle} />
            {/* --- CORRECTION 5 --- */}
            <ErrorMessage name="pouvoirs">
              {msg => <div style={errorStyle}>{msg}</div>}
            </ErrorMessage>
          </div>

          {/* Champs non-requis */}
          <div style={{ marginBottom: '1rem' }}>
            <label>Origine:</label>
            <Field name="origine" type="text" style={fieldStyle} />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label>Première Apparition:</label>
            <Field name="premiereApparition" type="text" style={fieldStyle} />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label>Image:</label>
            <input
              name="image"
              type="file"
              onChange={(e) => handleImageChange(e, setFieldValue)}
            />
            {imagePreview && (
              <img src={imagePreview} alt="Aperçu" style={{ width: '100px', height: '100px', objectFit: 'cover', marginTop: '10px' }} />
            )}
          </div>

          <button type="submit" style={{ padding: '0.7rem', width: '100%', backgroundColor: 'green', color: 'white' }}>
            {isEditMode ? 'Mettre à jour' : 'Créer le Héros'}
          </button>
        </Form>
      )}
    </Formik>
  );
};

// Styles basiques
const fieldStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.5rem',
  marginTop: '0.25rem'
};

const errorStyle: React.CSSProperties = {
  color: 'red',
  fontSize: '0.8rem'
};

export default HeroForm;