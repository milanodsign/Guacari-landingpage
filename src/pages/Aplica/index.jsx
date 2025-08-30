import React, { useState } from "react";
import {
  FaTrash,
  FaInfoCircle,
  FaUpload,
  FaFileAlt,
  FaMinus,
  FaPlus,
} from "react-icons/fa";
import styles from "./styles.module.css";
import { MdAdd } from "react-icons/md";

const Aplica = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    correo: "",
    departamento: "",
    ciudad: "",
    codigoZip: "",
    nombreProyecto: "",
    cargoProyecto: "",
    archivos: [],
    videosLinks: [""],
    categoria: "Tecnología",
    mensaje: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleVideoLinkChange = (index, value) => {
    const newLinks = [...formData.videosLinks];
    newLinks[index] = value;
    setFormData((prev) => ({
      ...prev,
      videosLinks: newLinks,
    }));
  };

  const addVideoLink = () => {
    setFormData((prev) => ({
      ...prev,
      videosLinks: [...prev.videosLinks, ""],
    }));
  };

  const removeVideoLink = (indexToRemove) => {
    if (formData.videosLinks.length > 1) {
      const newLinks = formData.videosLinks.filter(
        (_, index) => index !== indexToRemove
      );
      setFormData((prev) => ({
        ...prev,
        videosLinks: newLinks,
      }));
    }
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData((prev) => ({
      ...prev,
      archivos: [...prev.archivos, ...files],
    }));
  };

  const removeFile = (indexToRemove) => {
    const newFiles = formData.archivos.filter(
      (_, index) => index !== indexToRemove
    );
    setFormData((prev) => ({
      ...prev,
      archivos: newFiles,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Aplicación enviada:", formData);
    // Aquí iría la lógica de envío
  };

  return (
    <div className={styles.aplicaPage}>
      <div className={styles.aplicaContainer}>
        <h1 className={styles.pageTitle}>Aplica a Guacarí Capital</h1>
        <form className={styles.aplicaForm} onSubmit={handleSubmit}>
          <div className={styles.formGrid}>
            {/* Información Personal */}
            <div className={styles.formGroup}>
              <label htmlFor="nombre" className={styles.label}>
                Tu Nombre
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleInputChange}
                className={styles.input}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="telefono" className={styles.label}>
                Teléfono
              </label>
              <input
                type="tel"
                id="telefono"
                name="telefono"
                value={formData.telefono}
                onChange={handleInputChange}
                className={styles.input}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="correo" className={styles.label}>
                Correo
              </label>
              <input
                type="email"
                id="correo"
                name="correo"
                value={formData.correo}
                onChange={handleInputChange}
                className={styles.input}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="departamento" className={styles.label}>
                Departamento
              </label>
              <input
                type="text"
                id="departamento"
                name="departamento"
                value={formData.departamento}
                onChange={handleInputChange}
                className={styles.input}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="ciudad" className={styles.label}>
                Ciudad
              </label>
              <input
                type="text"
                id="ciudad"
                name="ciudad"
                value={formData.ciudad}
                onChange={handleInputChange}
                className={styles.input}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="codigoZip" className={styles.label}>
                Código ZIP
              </label>
              <input
                type="text"
                id="codigoZip"
                name="codigoZip"
                value={formData.codigoZip}
                onChange={handleInputChange}
                className={styles.input}
                required
              />
            </div>

            {/* Información del Proyecto */}
            <div className={styles.formGroup}>
              <label htmlFor="nombreProyecto" className={styles.label}>
                Nombre del Proyecto
              </label>
              <input
                type="text"
                id="nombreProyecto"
                name="nombreProyecto"
                value={formData.nombreProyecto}
                onChange={handleInputChange}
                className={styles.input}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="cargoProyecto" className={styles.label}>
                Cargo en el proyecto
              </label>
              <input
                type="text"
                id="cargoProyecto"
                name="cargoProyecto"
                value={formData.cargoProyecto}
                onChange={handleInputChange}
                className={styles.input}
                required
              />
            </div>
          </div>

          {/* Archivos y Videos */}
          <div className={styles.fileSection}>
            <div className={styles.uploadSection}>
              <label className={styles.label}>
                Cargar archivos de información del proyecto
                <span
                  className={styles.infoIcon}
                  title="Sube documentos como pitch deck, plan de negocio, estados financieros, prototipos o cualquier archivo que describa tu proyecto. Formatos aceptados: PDF, DOC, DOCX, PPT, PPTX, XLS, XLSX (máximo 10MB por archivo)"
                >
                  <FaInfoCircle />
                </span>
              </label>
              <div className={styles.uploadArea}>
                <input
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className={styles.fileInput}
                  id="fileUpload"
                />
                <label htmlFor="fileUpload" className={styles.uploadButton}>
                  <FaUpload style={{ fontSize: "24px", color: "#333333" }} />
                </label>
              </div>
              {formData.archivos.length > 0 && (
                <div className={styles.filePreview}>
                  <div>
                    {formData.archivos.map((file, index) => (
                      <div key={index} className={styles.fileItem}>
                        <div className={styles.fileIcon}>
                          <FaFileAlt
                            style={{ fontSize: "40px", color: "#c4d82f" }}
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className={styles.fileRemoveButton}
                          title="Eliminar archivo"
                        >
                          <FaTrash
                            style={{ fontSize: "10px", color: "white" }}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className={styles.fileNumbers}>
                    {formData.archivos.map((file, index) => (
                      <span key={index} title={file.name}>
                        {file.name.length > 10
                          ? `${file.name.substring(0, 10)}...`
                          : file.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className={styles.videoSection}>
              <label className={styles.label}>
                Links de vídeos sobre el proyecto
                <span
                  className={styles.infoIcon}
                  title="Comparte enlaces de videos que muestren tu proyecto en acción. Pueden ser demos, presentaciones, testimonios de usuarios o explicaciones del producto. Acepta links de YouTube, Vimeo, Loom o cualquier plataforma de video"
                >
                  <FaInfoCircle />
                </span>
              </label>
              {formData.videosLinks.map((link, index) => (
                <div key={index} className={styles.videoInputGroup}>
                  <input
                    type="url"
                    value={link}
                    onChange={(e) =>
                      handleVideoLinkChange(index, e.target.value)
                    }
                    className={styles.input}
                    placeholder="https://"
                  />
                  <div className={styles.iconGroup}>
                    {index === 0 && (
                      <FaPlus
                        onClick={addVideoLink}
                        className={styles.addIcon}
                        title="Agregar link"
                      />
                    )}
                    {index >= 1 && (
                      <FaMinus
                        onClick={() => removeVideoLink(index)}
                        className={styles.removeIcon}
                        title="Eliminar link"
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Categoría y Mensaje */}
          <div className={styles.bottomSection}>
            <div className={styles.formGroup}>
              <label htmlFor="categoria" className={styles.label}>
                Categoría del proyecto
              </label>
              <select
                id="categoria"
                name="categoria"
                value={formData.categoria}
                onChange={handleInputChange}
                className={styles.select}
              >
                <option value="Tecnología">Tecnología</option>
                <option value="Salud">Salud</option>
                <option value="Educación">Educación</option>
                <option value="Medio Ambiente">Medio Ambiente</option>
                <option value="Finanzas">Finanzas</option>
              </select>

              <button type="submit" className={styles.submitButton}>
                Aplicar en Guacarí
              </button>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="mensaje" className={styles.label}>
                Tu mensaje
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                value={formData.mensaje}
                onChange={handleInputChange}
                className={styles.textarea}
                rows="5"
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Aplica;
