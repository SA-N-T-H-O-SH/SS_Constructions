"use client"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/Button"
import { motion } from "framer-motion"
import { useInView } from "@/hooks/useInView"
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi"

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

type FormData = z.infer<typeof schema>

export function Contact() {
  const [ref, inView] = useInView(0.1)
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = (data: FormData) => console.log(data)

  return (
    <section id="contact" className="py-20 md:py-32 px-5 md:px-6 bg-gray-50 dark:bg-gray-900">
      <div ref={ref} className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold mb-8">Let&apos;s Talk</h2>
          <p className="text-base md:text-lg text-muted mb-8 md:mb-10">
            Have a project in mind? We&apos;d love to hear from you. Send us a message
            and we&apos;ll respond as soon as possible.
          </p>
          <div className="space-y-6">
            <a
              href="https://maps.app.goo.gl/8ZfrbsZpkdxcJgeR8"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 hover:text-accent transition group"
            >
              <FiMapPin className="text-accent text-xl mt-1 flex-shrink-0" />
              <span>
                1st Street, Sai Krishna Avenue, No. 60, Thaiyur Main Road, Thaiyur, Tamil Nadu 603103
              </span>
            </a>
            <div className="flex items-center gap-4">
              <FiPhone className="text-accent text-xl flex-shrink-0" />
              <span className="flex flex-wrap gap-x-2">
                <a href="tel:+918668067088" className="hover:text-accent transition">+91 8668067088</a>
                <span className="text-gray-400">/</span>
                <a href="tel:+919941565378" className="hover:text-accent transition">+91 9941565378</a>
              </span>
            </div>
            <div className="flex items-center gap-4">
              <FiMail className="text-accent text-xl flex-shrink-0" />
              <a href="mailto:info@ssconstructions.com" className="hover:text-accent transition">
                info@ssconstructions.com
              </a>
            </div>
          </div>
          {/* Google Map placeholder */}
          <div className="mt-8 md:mt-10 h-56 md:h-64 rounded-3xl overflow-hidden shadow-md">
            <iframe
              src="https://maps.google.com/maps?q=SS%20Constructions%20K.Manohar,%20Thaiyur&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="SS Constructions office location on Google Maps"
            />
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
        >
          <div>
            <input
              {...register("name")}
              autoComplete="name"
              placeholder="Your Name"
              className="w-full px-6 py-4 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 outline-none focus:ring-2 focus:ring-accent"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <input
              {...register("email")}
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="Email Address"
              className="w-full px-6 py-4 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 outline-none focus:ring-2 focus:ring-accent"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <input
              {...register("phone")}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="Phone Number"
              className="w-full px-6 py-4 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 outline-none focus:ring-2 focus:ring-accent"
            />
            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
          </div>
          <div>
            <textarea
              {...register("message")}
              rows={5}
              placeholder="Your Message"
              className="w-full px-6 py-4 rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 outline-none focus:ring-2 focus:ring-accent resize-none"
            />
            {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
          </div>
          <Button type="submit" size="lg" className="w-full">Send Message</Button>
        </motion.form>
      </div>
    </section>
  )
}